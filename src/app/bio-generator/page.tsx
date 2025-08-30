"use client";

import React, { useState } from "react";
import {
  Grid,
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

export default function BioGenerator() {
  const [activeStep, setActiveStep] = useState(0);
  const [bioText, setBioText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);
  const [bioId] = useState("demo-" + Math.random().toString(36).substr(2, 9));

  const handleGenerateQR = () => {
    if (!bioText.trim()) {
      return;
    }

    setIsGenerating(true);
    setActiveStep(1);

    // Simulate API call
    setTimeout(() => {
      setIsGenerating(false);
      setShowQR(true);
      setActiveStep(2);
      // Mock "save" to localStorage for demo persistence
      localStorage.setItem(`bio-${bioId}`, bioText);
    }, 1500);
  };

  const handleCopyLink = () => {
    const mockUrl = `${window.location.origin}/bio/${bioId}`;
    navigator.clipboard.writeText(mockUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setBioText("");
    setShowQR(false);
    setActiveStep(0);
  };

  const handleDownload = (format: string) => {
    // Mock download - in real app would generate actual file
    alert(`Downloading QR code as ${format.toUpperCase()}...`);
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
              Step 1 of 3: Enter Your Bio
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <TextField
              fullWidth
              multiline
              rows={12}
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
                disabled={!bioText.trim() || isGenerating}
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 4, py: 1.5 }}
              >
                {isGenerating ? "Generating..." : "Generate QR Code"}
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

            <Grid container spacing={4}>
              {/* QR Code */}
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="h6" gutterBottom>
                    QR Code
                  </Typography>
                  <Box
                    component="img"
                    src="/images/qr-code.svg"
                    alt="QR Code"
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
                    <Chip
                      label="Ready for printing"
                      size="small"
                      color="success"
                      sx={{ mr: 1 }}
                    />
                    <Chip
                      label="High quality"
                      size="small"
                      color="info"
                    />
                  </Box>
                </Box>
              </Grid>

              {/* Bio Preview & Link */}
              <Grid item xs={12} md={6}>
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
              </Grid>
            </Grid>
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