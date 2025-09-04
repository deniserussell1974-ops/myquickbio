"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Avatar,
  Chip,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ShareIcon from "@mui/icons-material/Share";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import { useParams } from "next/navigation";
import Link from "next/link";

// Mock data for demo
const mockBios: Record<string, any> = {
  "demo-123": {
    name: "Denise Russell",
    bio: "Interior designer with 10+ years experience transforming spaces. Specializing in modern, functional aesthetics that reflect your personality. Let's create your dream space together!",
    viewCount: 42,
    createdAt: "2024-08-29",
  },
};

export default function BioDisplay() {
  const params = useParams();
  const bioId = params.id as string;
  const [loading, setLoading] = useState(true);
  const [bioData, setBioData] = useState<any>(null);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    // Simulate fetching bio data
    setTimeout(() => {
      // Check localStorage first (for newly created bios)
      const localBio = localStorage.getItem(`bio-${bioId}`);
      
      if (localBio) {
        // Parse if it's JSON, otherwise use as is
        try {
          const parsed = JSON.parse(localBio);
          setBioData(parsed);
        } catch {
          setBioData({
            name: "Guest User",
            bio: localBio,
            viewCount: 1,
            createdAt: new Date().toISOString().split('T')[0],
          });
        }
      } else if (mockBios[bioId]) {
        setBioData(mockBios[bioId]);
      } else {
        setBioData(null);
      }
      
      setLoading(false);
    }, 500);
  }, [bioId]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: bioData?.name || "My Bio",
        text: "Check out my bio!",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (!bioData) {
    return (
      <Box sx={{ p: 3, maxWidth: 600, mx: "auto", textAlign: "center" }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Bio Not Found
          </Typography>
          <Typography variant="body2">
            The bio you're looking for doesn't exist or has been removed.
          </Typography>
        </Alert>
        
        <Button
          component={Link}
          href="/bio-generator"
          variant="contained"
          startIcon={<QrCode2Icon />}
        >
          Create Your Own Bio
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ textAlign: "center", py: 4 }}>
          <Avatar sx={{ width: 100, height: 100, mx: "auto", mb: 2, bgcolor: "primary.main" }}>
            <PersonIcon sx={{ fontSize: 60 }} />
          </Avatar>

          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
            {bioData.name}
          </Typography>

          <Box sx={{ display: "flex", gap: 1, justifyContent: "center", mb: 3 }}>
            <Chip
              icon={<VisibilityIcon />}
              label={`${bioData.viewCount || 0} views`}
              size="small"
              variant="outlined"
            />
            <Chip
              label={`Created ${bioData.createdAt}`}
              size="small"
              variant="outlined"
            />
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography 
            variant="body1" 
            sx={{ 
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
              textAlign: "left",
              px: 2
            }}
          >
            {bioData.bio}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
            <Button
              variant="outlined"
              startIcon={<ShareIcon />}
              onClick={handleShare}
              color={shared ? "success" : "primary"}
            >
              {shared ? "Link Copied!" : "Share Bio"}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent sx={{ textAlign: "center" }}>
          <Typography variant="h6" gutterBottom>
            Want to create your own bio?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Get your own QR code and digital business card in seconds!
          </Typography>
          <Button
            component={Link}
            href="/bio-generator"
            variant="contained"
            startIcon={<QrCode2Icon />}
            fullWidth
          >
            Create Your Bio and QR Code Here
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}