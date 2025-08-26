"use client";

import * as React from "react";
import { useState } from "react";
import { 
  Container, 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Card, 
  Grid, 
  FormControl,
  Paper 
} from "@mui/material";
import QrCodeIcon from '@mui/icons-material/QrCode';
import DownloadIcon from '@mui/icons-material/Download';

export default function Home() {
  const [bio, setBio] = useState("");
  const [showQRCode, setShowQRCode] = useState(false);
  const [generatedQR, setGeneratedQR] = useState(false);

  const handleBioChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setBio(event.target.value);
  };

  const handleGenerateQR = () => {
    if (bio.trim()) {
      setShowQRCode(true);
      setGeneratedQR(true);
    }
  };

  const handleDownload = (format: string) => {
    // Mock download functionality
    alert(`Mock download: QR Code downloaded as ${format.toUpperCase()}`);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4, minHeight: "100vh" }}>
      {/* Header */}
      <Box textAlign="center" sx={{ mb: 4 }}>
        <Typography 
          variant="h2" 
          component="h1" 
          sx={{ 
            fontSize: { xs: "2rem", md: "2.5rem" },
            fontWeight: 700,
            mb: 2,
            color: "#1976d2"
          }}
        >
          MyQuickBio.me
        </Typography>
        <Typography 
          variant="h5" 
          sx={{ 
            fontSize: { xs: "1.1rem", md: "1.3rem" },
            color: "#666",
            fontWeight: 400
          }}
        >
          Create Your Personal Bio & QR Code
        </Typography>
      </Box>

      {/* Bio Entry Form */}
      <Card
        sx={{
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          borderRadius: "12px",
          mb: 4,
          padding: { xs: "20px", sm: "30px" },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontSize: "18px",
            fontWeight: 600,
            mb: 3,
            color: "#333"
          }}
        >
          Enter your bio (up to 500 characters):
        </Typography>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <TextField
            multiline
            rows={6}
            placeholder="Tell people about yourself... Share your story, interests, profession, or anything you'd like others to know!"
            variant="outlined"
            value={bio}
            onChange={handleBioChange}
            inputProps={{ maxLength: 500 }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontSize: "16px",
              },
            }}
          />
          <Box 
            sx={{ 
              display: "flex", 
              justifyContent: "space-between", 
              mt: 1,
              color: bio.length > 450 ? "#d32f2f" : "#666"
            }}
          >
            <Typography variant="body2">
              Characters used: {bio.length}/500
            </Typography>
            {bio.length > 450 && (
              <Typography variant="body2" color="error">
                Almost at limit!
              </Typography>
            )}
          </Box>
        </FormControl>

        <Button
          variant="contained"
          size="large"
          onClick={handleGenerateQR}
          disabled={!bio.trim()}
          startIcon={<QrCodeIcon />}
          sx={{
            fontSize: "16px",
            fontWeight: 600,
            py: 1.5,
            px: 4,
            borderRadius: "8px",
            width: { xs: "100%", sm: "auto" }
          }}
        >
          Generate QR Code
        </Button>
      </Card>

      {/* QR Code Preview */}
      {showQRCode && (
        <Card
          sx={{
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            borderRadius: "12px",
            padding: { xs: "20px", sm: "30px" },
            textAlign: "center"
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontSize: "18px",
              fontWeight: 600,
              mb: 3,
              color: "#333"
            }}
          >
            Your QR Code is Ready!
          </Typography>

          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={4}>
              {/* Mock QR Code */}
              <Paper
                elevation={2}
                sx={{
                  width: 200,
                  height: 200,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  background: "linear-gradient(45deg, #f0f0f0 25%, transparent 25%), linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f0f0f0 75%), linear-gradient(-45deg, transparent 75%, #f0f0f0 75%)",
                  backgroundSize: "20px 20px",
                  backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px"
                }}
              >
                <QrCodeIcon sx={{ fontSize: 80, color: "#333" }} />
              </Paper>
            </Grid>

            <Grid item xs={12} md={8}>
              <Box textAlign={{ xs: "center", md: "left" }}>
                <Typography variant="body1" sx={{ mb: 2, color: "#666" }}>
                  Your bio will appear here with a unique URL:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    fontFamily: "monospace", 
                    backgroundColor: "#f5f5f5", 
                    padding: "8px 12px", 
                    borderRadius: "4px",
                    mb: 3,
                    wordBreak: "break-all"
                  }}
                >
                  myquickbio.me/bio/abc123xyz
                </Typography>

                <Typography variant="body2" sx={{ mb: 3, fontStyle: "italic", color: "#666" }}>
                  "{bio.substring(0, 100)}{bio.length > 100 ? "..." : ""}"
                </Typography>

                <Box sx={{ display: "flex", gap: 2, justifyContent: { xs: "center", md: "flex-start" } }}>
                  <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={() => handleDownload("png")}
                    sx={{ borderRadius: "6px" }}
                  >
                    PNG
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={() => handleDownload("svg")}
                    sx={{ borderRadius: "6px" }}
                  >
                    SVG
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, p: 2, backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
            <Typography variant="body2" color="text.secondary">
              💡 <strong>Perfect for printing!</strong> Download your QR code and print it on labels, business cards, or flyers. People can scan it with their phone to view your bio instantly.
            </Typography>
          </Box>
        </Card>
      )}

      {/* Mock Bio Display (what people see when they scan) */}
      {generatedQR && (
        <Card
          sx={{
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            borderRadius: "12px",
            mt: 4,
            padding: { xs: "20px", sm: "30px" },
            border: "2px dashed #ddd"
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "12px",
              color: "#999",
              mb: 2,
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}
          >
            Preview: What people see when they scan your QR code
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontSize: "20px",
              fontWeight: 600,
              mb: 2,
              color: "#333"
            }}
          >
            My Bio
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 4,
              lineHeight: 1.6,
              color: "#555"
            }}
          >
            {bio}
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{
              fontSize: "16px",
              fontWeight: 600,
              py: 1.5,
              px: 4,
              borderRadius: "8px",
              width: { xs: "100%", sm: "auto" }
            }}
          >
            Create your Bio and QR Code Here
          </Button>
        </Card>
      )}
    </Container>
  );
}