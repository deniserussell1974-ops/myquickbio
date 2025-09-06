"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  LinearProgress,
  Divider,
  Chip,
  Container,
  Stepper,
  Step,
  StepLabel,
  Paper,
} from "@mui/material";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DownloadIcon from "@mui/icons-material/Download";
import RefreshIcon from "@mui/icons-material/Refresh";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PersonIcon from "@mui/icons-material/Person";
import QRCode from "qrcode";
import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
import type { Schema } from "../../../amplify/data/resource";
import outputs from "../../../amplify_outputs.json";

// Configure Amplify
Amplify.configure(outputs);

// Create data client
const client = generateClient<Schema>({
  authMode: "apiKey"
});

const steps = ["Enter Details", "Generate QR", "Share & Download"];

// Function to generate a unique slug
function generateSlug(name: string): string {
  const baseSlug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const randomSuffix = Math.random().toString(36).substr(2, 6);
  return `${baseSlug}-${randomSuffix}`;
}

export default function BioGenerator() {
  const [activeStep, setActiveStep] = useState(0);
  const [bioName, setBioName] = useState("");
  const [bioText, setBioText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);
  const [bioSlug, setBioSlug] = useState("");
  const [error, setError] = useState("");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState("");
  const [existingBio, setExistingBio] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing bio on component mount
  useEffect(() => {
    const checkExistingBio = async () => {
      const storedBio = localStorage.getItem('myQuickBio');
      if (storedBio) {
        try {
          const bioData = JSON.parse(storedBio);
          // Fetch the bio from database to get current data
          const { data } = await client.models.Bio.get({ slug: bioData.slug });
          if (data) {
            setExistingBio(data);
            setBioName(data.name);
            setBioText(data.bio);
            setBioSlug(data.slug);
            setShowQR(true);
            setActiveStep(2);
            
            // Generate QR for existing bio
            const bioUrl = `${window.location.origin}/bio/${data.slug}`;
            const qrDataUrl = await QRCode.toDataURL(bioUrl, {
              width: 300,
              margin: 2,
              color: {
                dark: '#2d1b45',
                light: '#ffffff',
              },
            });
            setQrCodeDataUrl(qrDataUrl);
          }
        } catch (error) {
          console.error('Error loading existing bio:', error);
          localStorage.removeItem('myQuickBio');
        }
      }
      setIsLoading(false);
    };
    
    checkExistingBio();
  }, []);

  const handleGenerateQR = async () => {
    if (!bioName.trim() || !bioText.trim()) {
      setError("Please enter both your name and bio");
      return;
    }

    setIsGenerating(true);
    setActiveStep(1);
    setError("");

    try {
      let bioData;
      let slug;
      
      if (existingBio) {
        // Update existing bio
        slug = existingBio.slug;
        const { data, errors } = await client.models.Bio.update({
          slug: slug,
          name: bioName,
          bio: bioText,
        });
        
        if (errors || !data) {
          console.error('GraphQL errors:', errors);
          setError("Failed to update bio. Please try again.");
          setIsGenerating(false);
          return;
        }
        
        bioData = data;
      } else {
        // Create new bio
        slug = generateSlug(bioName);
        const { data, errors } = await client.models.Bio.create({
          slug: slug,
          name: bioName,
          bio: bioText,
        });

        if (errors || !data) {
          console.error('GraphQL errors:', errors);
          setError("Failed to save bio. Please try again.");
          setIsGenerating(false);
          return;
        }
        
        bioData = data;
      }

      setBioSlug(bioData.slug);
      
      // Store bio info in localStorage for device fingerprinting
      localStorage.setItem('myQuickBio', JSON.stringify({
        slug: bioData.slug,
        name: bioData.name,
        createdAt: Date.now()
      }));

      // Generate real QR code
      const bioUrl = `${window.location.origin}/bio/${bioData.slug}`;
      const qrDataUrl = await QRCode.toDataURL(bioUrl, {
        width: 400,
        margin: 2,
        color: {
          dark: '#1976d2',
          light: '#ffffff'
        }
      });
      
      setQrCodeDataUrl(qrDataUrl);
      setTimeout(() => {
        setIsGenerating(false);
        setShowQR(true);
        setActiveStep(2);
      }, 1000);
    } catch (error) {
      console.error('Error generating QR code:', error);
      setError("Failed to generate QR code. Please try again.");
      setIsGenerating(false);
    }
  };

  const handleCopyLink = () => {
    const bioUrl = `${window.location.origin}/bio/${bioSlug}`;
    navigator.clipboard.writeText(bioUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (qrCodeDataUrl) {
      const link = document.createElement("a");
      link.download = `myquickbio-${bioName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
      link.href = qrCodeDataUrl;
      link.click();
    }
  };

  const handleReset = () => {
    // Clear localStorage to allow creating a new bio (admin/testing only)
    localStorage.removeItem('myQuickBio');
    setBioName("");
    setBioText("");
    setShowQR(false);
    setActiveStep(0);
    setError("");
    setQrCodeDataUrl("");
    setBioSlug("");
    setExistingBio(null);
  };

  if (showQR) {
    return (
      <Box sx={{ bgcolor: '#fafbfc', minHeight: '100vh' }}>
        <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
          <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
            <CheckCircleIcon sx={{ fontSize: { xs: 70, md: 90 }, color: "#22c55e", mb: 2 }} />
            <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, color: '#2d1b45', fontSize: { xs: '2.2rem', md: '4rem' } }}>
              You're all set! 🎉
            </Typography>
            <Typography variant="h5" sx={{ fontSize: { xs: '1.2rem', md: '1.6rem' }, color: '#6b5a80' }}>
              Your QR code is ready to share with the world
            </Typography>
          </Box>

        <Stepper activeStep={activeStep} sx={{ mb: 6 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        <Card elevation={0} sx={{ 
          bgcolor: 'white',
          borderRadius: '24px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          overflow: 'hidden'
        }}>
          <CardContent sx={{ textAlign: "center", p: { xs: 3, md: 6 } }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.8rem', md: '2.5rem' }, color: '#2d1b45' }}>
              {bioName}
            </Typography>
            <Typography variant="body1" sx={{ mb: { xs: 3, md: 4 }, color: '#6b5a80', fontSize: '1.1rem' }}>
              Your bio is live and ready to scan! 📍
            </Typography>
            
            <Paper 
              elevation={4}
              sx={{ 
                width: { xs: 250, md: 320 }, 
                height: { xs: 250, md: 320 }, 
                mx: "auto", 
                my: { xs: 3, md: 4 },
                p: { xs: 2, md: 3 },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 3,
                background: 'linear-gradient(45deg, #f3f4f6 0%, #ffffff 100%)'
              }}
            >
              {qrCodeDataUrl ? (
                <img 
                  src={qrCodeDataUrl} 
                  alt="QR Code" 
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              ) : (
                <Typography color="text.secondary">
                  QR Code Loading...
                </Typography>
              )}
            </Paper>

            <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mb: 4, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<DownloadIcon />}
                onClick={handleDownload}
                sx={{ 
                  px: 4,
                  py: 1.5,
                  borderRadius: '20px',
                  bgcolor: '#d4ffea',
                  color: '#0b4d2f',
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': {
                    bgcolor: '#b9f3d1',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Download QR Code 📥
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={copied ? <CheckCircleIcon /> : <ContentCopyIcon />}
                onClick={handleCopyLink}
                sx={{ 
                  px: 4,
                  py: 1.5,
                  borderRadius: '20px',
                  borderColor: copied ? '#d4ffea' : '#eecbff',
                  color: copied ? '#0b4d2f' : '#2d1b45',
                  fontWeight: 600,
                  textTransform: 'none',
                  bgcolor: copied ? '#d4ffea20' : 'transparent',
                  '&:hover': {
                    borderColor: copied ? '#b9f3d1' : '#e6b8ff',
                    bgcolor: copied ? '#d4ffea30' : '#eecbff20',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                {copied ? "Link Copied! ✅" : "Copy Bio Link 🔗"}
              </Button>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box sx={{ p: 3, bgcolor: 'grey.50', borderRadius: 2, mb: 4 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Your bio is now live at:
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  fontFamily: 'monospace',
                  bgcolor: 'white',
                  p: 1,
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: 'divider'
                }}
              >
                {`${window.location.origin}/bio/${bioSlug}`}
              </Typography>
            </Box>

            <Button
              variant="outlined"
              size="large"
              startIcon={<RefreshIcon />}
              onClick={handleReset}
              fullWidth
              sx={{ 
                maxWidth: 300,
                borderRadius: '20px',
                borderColor: '#eecbff',
                color: '#2d1b45',
                fontWeight: 600,
                py: 1.5,
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#e6b8ff',
                  bgcolor: '#eecbff20'
                }
              }}
            >
              Create Another Bio 🔄
            </Button>
          </CardContent>
        </Card>
      </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#fafbfc', minHeight: '100vh' }}>
      <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
          <Box sx={{ 
            bgcolor: '#eecbff', 
            width: { xs: 80, md: 100 },
            height: { xs: 80, md: 100 },
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
            boxShadow: '0 8px 24px rgba(238, 203, 255, 0.4)'
          }}>
            <QrCode2Icon sx={{ fontSize: { xs: 50, md: 60 }, color: "#2d1b45" }} />
          </Box>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2.2rem', md: '4rem' }, color: '#2d1b45' }}>
            Create Your Bio 🎨
          </Typography>
          <Typography variant="h5" sx={{ fontSize: { xs: '1.2rem', md: '1.6rem' }, color: '#6b5a80' }}>
            Your digital vibe in 60 seconds or less
          </Typography>
        </Box>

        <Stepper activeStep={activeStep} sx={{ 
          mb: { xs: 5, md: 7 },
          '& .MuiStepIcon-root': {
            color: '#d4ffea',
            '&.Mui-active': { color: '#eecbff' },
            '&.Mui-completed': { color: '#d4ffea' }
          }
        }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Card elevation={0} sx={{ 
          bgcolor: 'white',
          borderRadius: '24px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          overflow: 'hidden'
        }}>
          <Box sx={{ bgcolor: '#d4ffea', p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 1.5, 
                borderRadius: '12px',
                display: 'flex'
              }}>
                <PersonIcon sx={{ fontSize: { xs: 24, md: 32 }, color: '#0b4d2f' }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: '1.6rem', md: '2.2rem' }, color: '#0b4d2f' }}>
                Tell Us About You 💭
              </Typography>
            </Box>
          </Box>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}
          
          {existingBio && (
            <Alert severity="info" sx={{ mb: 3, borderRadius: 2, bgcolor: '#eecbff20', color: '#2d1b45' }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Welcome back! 👋
              </Typography>
              <Typography variant="body2">
                You already have a bio. Updating it will replace your current one.
              </Typography>
            </Alert>
          )}

          <TextField
            fullWidth
            label="Your Name"
            variant="outlined"
            placeholder="What should we call you?"
            value={bioName}
            onChange={(e) => setBioName(e.target.value)}
            sx={{ 
              mb: { xs: 3, md: 4 },
              '& .MuiOutlinedInput-root': {
                borderRadius: '16px',
                fontSize: { xs: '1rem', md: '1.1rem' },
                '&:hover fieldset': {
                  borderColor: '#eecbff',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#eecbff',
                }
              },
              '& .MuiInputLabel-root.Mui-focused': {
                color: '#2d1b45'
              }
            }}
          />

          <TextField
            fullWidth
            multiline
            rows={6}
            label="Your Bio (500 characters max)"
            variant="outlined"
            placeholder="Tell your story! What do you do? What makes you awesome? Drop your socials if you want 📱"
            value={bioText}
            onChange={(e) => setBioText(e.target.value.slice(0, 500))}
            sx={{ 
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '16px',
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.6,
                '&:hover fieldset': {
                  borderColor: '#eecbff',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#eecbff',
                }
              },
              '& .MuiInputLabel-root.Mui-focused': {
                color: '#2d1b45'
              }
            }}
          />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
            <Typography 
              variant="body2" 
              sx={{ 
                fontWeight: bioText.length > 450 ? 700 : 500,
                color: bioText.length > 450 ? "#ff6b6b" : "#6b5a80"
              }}
            >
              {bioText.length}/500 characters
            </Typography>
            {bioText.length > 400 && (
              <Chip 
                label={`${500 - bioText.length} left! 🏃`} 
                size="small" 
                sx={{
                  bgcolor: bioText.length > 450 ? "#ffe0e0" : "#fff6e0",
                  color: bioText.length > 450 ? "#ff6b6b" : "#f59e0b",
                  borderColor: bioText.length > 450 ? "#ffb3b3" : "#fbbf24",
                  fontWeight: 600
                }}
                variant="outlined"
              />
            )}
          </Box>

          <Box sx={{ textAlign: 'center' }}>
            <Button
              variant="contained"
              size="large"
              onClick={handleGenerateQR}
              disabled={!bioName.trim() || !bioText.trim() || isGenerating}
              endIcon={<QrCode2Icon />}
              sx={{ 
                px: { xs: 5, md: 7 }, 
                py: { xs: 2, md: 2.5 }, 
                fontSize: { xs: '1.1rem', md: '1.3rem' },
                fontWeight: 700,
                borderRadius: '30px',
                bgcolor: '#eecbff',
                color: '#2d1b45',
                textTransform: 'none',
                boxShadow: '0 8px 24px rgba(238, 203, 255, 0.4)',
                '&:hover': {
                  bgcolor: '#e6b8ff',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 32px rgba(238, 203, 255, 0.5)'
                },
                '&:disabled': {
                  bgcolor: '#f5f5f5',
                  color: '#999'
                }
              }}
            >
              {isGenerating ? (existingBio ? "Updating... ✨" : "Creating magic... ✨") : (existingBio ? "Update My Bio 🔄" : "Generate My QR Code 🎯")}
            </Button>
          </Box>

          {isGenerating && (
            <Box sx={{ mt: 4 }}>
              <LinearProgress 
                sx={{ 
                  borderRadius: 1,
                  height: 8,
                  bgcolor: 'grey.200',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 1
                  }
                }} 
              />
              <Typography 
                variant="body2" 
                color="text.secondary" 
                sx={{ textAlign: 'center', mt: 2 }}
              >
                Saving your bio and generating QR code...
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
    </Box>
  );
}