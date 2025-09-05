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
import type { Schema } from "@/amplify/data/resource";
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

  const handleGenerateQR = async () => {
    if (!bioName.trim() || !bioText.trim()) {
      setError("Please enter both your name and bio");
      return;
    }

    setIsGenerating(true);
    setActiveStep(1);
    setError("");

    try {
      // Generate unique slug
      const slug = generateSlug(bioName);
      
      // Save bio to DynamoDB via Amplify Data
      const { data, errors } = await client.models.Bio.create({
        slug: slug,
        name: bioName,
        bio: bioText,
      });

      if (errors) {
        console.error('GraphQL errors:', errors);
        setError("Failed to save bio. Please try again.");
        setIsGenerating(false);
        return;
      }

      if (!data) {
        setError("Failed to save bio. Please try again.");
        setIsGenerating(false);
        return;
      }

      setBioSlug(data.slug);

      // Generate real QR code
      const bioUrl = `${window.location.origin}/bio/${data.slug}`;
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
    setBioName("");
    setBioText("");
    setShowQR(false);
    setActiveStep(0);
    setError("");
    setQrCodeDataUrl("");
    setBioSlug("");
  };

  if (showQR) {
    return (
      <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
          <CheckCircleIcon sx={{ fontSize: { xs: 60, md: 80 }, color: "success.main", mb: 2 }} />
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, color: 'success.main', fontSize: { xs: '1.8rem', md: '3.5rem' } }}>
            Success!
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}>
            Your bio and QR code are ready to share
          </Typography>
        </Box>

        <Stepper activeStep={activeStep} sx={{ mb: 6 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        <Card elevation={0} sx={{ border: '2px solid', borderColor: 'success.light', borderRadius: 3 }}>
          <CardContent sx={{ textAlign: "center", p: { xs: 3, md: 6 } }}>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, fontSize: { xs: '1.5rem', md: '2.125rem' } }}>
              {bioName}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: { xs: 3, md: 4 } }}>
              Your digital business card is live!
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
                sx={{ px: 3 }}
              >
                Download QR Code
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={copied ? <CheckCircleIcon /> : <ContentCopyIcon />}
                onClick={handleCopyLink}
                color={copied ? "success" : "primary"}
                sx={{ px: 3 }}
              >
                {copied ? "Link Copied!" : "Copy Bio Link"}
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
              sx={{ maxWidth: 300 }}
            >
              Create Another Bio
            </Button>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
      <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
        <QrCode2Icon sx={{ fontSize: { xs: 60, md: 80 }, color: "primary.main", mb: 2 }} />
        <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '1.8rem', md: '3.5rem' } }}>
          Create Your Bio
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}>
          Generate your digital business card in 60 seconds
        </Typography>
      </Box>

      <Stepper activeStep={activeStep} sx={{ mb: { xs: 4, md: 6 } }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card elevation={0} sx={{ border: '2px solid', borderColor: 'primary.light', borderRadius: 3 }}>
        <CardContent sx={{ p: { xs: 3, md: 6 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: { xs: 3, md: 4 } }}>
            <PersonIcon sx={{ fontSize: { xs: 24, md: 32 }, color: 'primary.main' }} />
            <Typography variant="h4" sx={{ fontWeight: 600, fontSize: { xs: '1.5rem', md: '2.125rem' } }}>
              Tell Us About Yourself
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Your Name or Business Title"
            variant="outlined"
            placeholder="e.g., Sarah Johnson, Interior Designer"
            value={bioName}
            onChange={(e) => setBioName(e.target.value)}
            sx={{ 
              mb: { xs: 3, md: 4 },
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                fontSize: { xs: '1rem', md: '1.1rem' }
              }
            }}
          />

          <TextField
            fullWidth
            multiline
            rows={{ xs: 6, md: 8 }}
            label="Your Bio (500 characters max)"
            variant="outlined"
            placeholder="Share your story, expertise, contact information, or what makes you unique. This will be displayed when people scan your QR code!"
            value={bioText}
            onChange={(e) => setBioText(e.target.value.slice(0, 500))}
            sx={{ 
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                fontSize: '1.1rem',
                lineHeight: 1.6
              }
            }}
          />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
            <Typography 
              variant="body2" 
              color={bioText.length > 450 ? "error" : "text.secondary"}
              sx={{ fontWeight: bioText.length > 450 ? 600 : 400 }}
            >
              {bioText.length}/500 characters
            </Typography>
            {bioText.length > 400 && (
              <Chip 
                label={`${500 - bioText.length} left`} 
                size="small" 
                color={bioText.length > 450 ? "error" : "warning"}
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
                px: { xs: 4, md: 6 }, 
                py: { xs: 1.5, md: 2 }, 
                fontSize: { xs: '1rem', md: '1.2rem' },
                borderRadius: 2,
                boxShadow: 3,
                '&:hover': {
                  boxShadow: 6
                }
              }}
            >
              {isGenerating ? "Creating Your QR Code..." : "Generate QR Code"}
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
  );
}