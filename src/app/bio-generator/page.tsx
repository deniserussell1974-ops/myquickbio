"use client";

import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  LinearProgress,
  Chip,
  IconButton,
  Divider,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DownloadIcon from "@mui/icons-material/Download";
import RefreshIcon from "@mui/icons-material/Refresh";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { dataClient } from "@/providers/AmplifyProvider";
import QRCode from "qrcode";

export default function BioGenerator() {
  const [activeStep, setActiveStep] = useState(0);
  const [bioName, setBioName] = useState("");
  const [bioText, setBioText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);
  const [bioId] = useState("bio-" + Math.random().toString(36).substr(2, 9));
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
      console.log('💾 Saving bio to database...');
      
      // Save to Amplify API
      const { data: savedBio, errors } = await dataClient.models.Bio.create({
        bioId: bioId,
        name: bioName,
        content: bioText,
        viewCount: 0
      });
      
      if (errors) {
        console.error('❌ Failed to save bio:', errors);
        setError("Failed to save bio. Please try again.");
        setIsGenerating(false);
        return;
      }
      
      console.log('✅ Bio saved successfully:', savedBio);
      
      // Generate QR code with the bio URL
      const bioUrl = `${window.location.origin}/bio/${bioId}`;
      try {
        const qrDataUrl = await QRCode.toDataURL(bioUrl, {
          width: 400,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });
        setQrCodeDataUrl(qrDataUrl);
        console.log('🎯 QR code generated for URL:', bioUrl);
      } catch (qrError) {
        console.error('Failed to generate QR code:', qrError);
      }
      
      // Also save to localStorage for backwards compatibility
      localStorage.setItem(`bio-${bioId}`, bioText);
      
      setIsGenerating(false);
      setShowQR(true);
      setActiveStep(2);
    } catch (error) {
      console.error('❌ Error saving bio:', error);
      setError("Failed to save bio. Please try again.");
      setIsGenerating(false);
    }
  };

  const handleCopyLink = () => {
    const mockUrl = `${window.location.origin}/bio/${bioId}`;
    navigator.clipboard.writeText(mockUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setBioName("");
    setBioText("");
    setShowQR(false);
    setActiveStep(0);
    setError("");
    setQrCodeDataUrl("");
  };

  const handleDownload = () => {
    if (qrCodeDataUrl) {
      const link = document.createElement('a');
      link.download = `qr-${bioId}.png`;
      link.href = qrCodeDataUrl;
      link.click();
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", py: 4 }}>
      {/* Main Header */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h3" gutterBottom sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2 }}>
          <QrCode2Icon sx={{ fontSize: 48, color: "primary.main" }} />
          Bio QR Code Generator
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Create your digital business card with QR
        </Typography>
      </Box>

      {/* Single Main Card */}
      {!showQR ? (
        <Card sx={{ overflow: "visible" }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 1 }}>
              Step 1 of 3: Enter Your Information
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <TextField
              fullWidth
              label="Your Name or Title"
              variant="outlined"
              placeholder="e.g., John Smith, Interior Designer, ABC Company"
              value={bioName}
              onChange={(e) => setBioName(e.target.value)}
              sx={{ mb: 3 }}
            />

            <TextField
              fullWidth
              multiline
              rows={10}
              label="Your Bio"
              variant="outlined"
              placeholder="Enter your professional bio here... Share your story, profession, interests, contact information, or anything you'd like others to know when they scan your QR code!"
              value={bioText}
              onChange={(e) => setBioText(e.target.value.slice(0, 500))}
              sx={{ 
                mb: 3,
                '& .MuiOutlinedInput-root': {
                  fontSize: '1.1rem',
                  lineHeight: 1.6,
                }
              }}
            />
            
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="body2" color="text.secondary">
                {bioText.length}/500 characters
              </Typography>
              
              <Button
                variant="contained"
                size="large"
                onClick={handleGenerateQR}
                disabled={!bioName.trim() || !bioText.trim() || isGenerating}
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 4, py: 1.5 }}
              >
                {isGenerating ? "Saving..." : "Generate QR Code"}
              </Button>
            </Box>

            {isGenerating && (
              <LinearProgress sx={{ mt: 3 }} />
            )}
          </CardContent>
        </Card>
      ) : (
        /* Step 2: QR Code Result */
        <Card sx={{ overflow: "visible" }}>
          <CardContent sx={{ p: 4 }}>
            <Alert severity="success" icon={<CheckCircleIcon />} sx={{ mb: 3 }}>
              Success! Your bio has been saved and QR code generated.
            </Alert>

            <Typography variant="h5" gutterBottom sx={{ mb: 1 }}>
              Step 2 of 3: Your QR Code
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 4 }}>
              {/* QR Code */}
              <Box sx={{ flex: 1, textAlign: "center" }}>
                <Typography variant="h6" gutterBottom>
                  QR Code
                </Typography>
                {qrCodeDataUrl ? (
                  <Box
                    component="img"
                    src={qrCodeDataUrl}
                    alt="QR Code for your bio"
                    sx={{
                      width: "100%",
                      maxWidth: 280,
                      height: "auto",
                      p: 2,
                      bgcolor: "white",
                      border: "2px solid",
                      borderColor: "grey.300",
                      borderRadius: 2,
                      mb: 2,
                    }}
                  />
                ) : (
                  <Box sx={{ 
                    width: 280, 
                    height: 280, 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    bgcolor: "grey.100",
                    borderRadius: 2,
                    mb: 2
                  }}>
                    <CircularProgress />
                  </Box>
                )}
                
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => window.open(`/bio/${bioId}`, '_blank')}
                  size="large"
                  sx={{ 
                    py: 2,
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    bgcolor: 'primary.main',
                    '&:hover': {
                      bgcolor: 'primary.dark'
                    }
                  }}
                >
                  📱 TAP TO SEE QR SCAN
                  <br />
                  <Typography variant="caption" sx={{ fontSize: '0.8rem', opacity: 0.9 }}>
                    (Simulates what others see)
                  </Typography>
                </Button>

                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<DownloadIcon />}
                    onClick={handleDownload}
                    sx={{ mb: 2 }}
                  >
                    Download QR Code
                  </Button>
                  <Chip
                    label="Ready for printing"
                    size="small"
                    color="success"
                    sx={{ mr: 1 }}
                  />
                  <Chip
                    label="High quality PNG"
                    size="small"
                    color="info"
                  />
                </Box>
              </Box>

              {/* Bio Preview & Link */}
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" gutterBottom>
                  Bio Preview
                </Typography>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: "grey.50", 
                  borderRadius: 1, 
                  mb: 3,
                  maxHeight: 200,
                  overflow: "auto"
                }}>
                  <Typography variant="h6" gutterBottom color="primary">
                    {bioName}
                  </Typography>
                  <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                    {bioText}
                  </Typography>
                </Box>

                <Typography variant="h6" gutterBottom>
                  Shareable Link
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <TextField
                    fullWidth
                    size="small"
                    value={`${window.location.origin}/bio/${bioId}`}
                    InputProps={{
                      readOnly: true,
                      endAdornment: (
                        <IconButton onClick={handleCopyLink} size="small">
                          <ContentCopyIcon fontSize="small" />
                        </IconButton>
                      ),
                    }}
                  />
                </Box>
                {copied && (
                  <Typography variant="caption" color="success.main">
                    ✓ Link copied to clipboard!
                  </Typography>
                )}

                <Box sx={{ mt: 4 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    startIcon={<RefreshIcon />}
                    onClick={handleReset}
                    size="large"
                  >
                    Create Another Bio
                  </Button>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Bottom Tips - Always Visible */}
      <Box sx={{ 
        mt: 4, 
        p: 3, 
        bgcolor: "grey.50", 
        borderRadius: 2,
        textAlign: "center"
      }}>
        <Typography variant="body2" color="text.secondary">
          💡 <strong>How it works:</strong> ① Write Bio → ② Get QR Code → ③ Share on business cards, stickers, or digitally
        </Typography>
      </Box>
    </Box>
  );
}