"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Avatar,
  Chip,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ShareIcon from "@mui/icons-material/Share";
import Link from "next/link";
import { useParams } from "next/navigation";
import { dataClient } from "@/providers/AmplifyProvider";

// Mock data for demo
const mockBios: Record<string, any> = {
  "denise-designer": {
    name: "Denise Johnson",
    bio: "Creative interior designer with 8+ years transforming spaces. Residential & commercial design. Specializing in modern, functional aesthetics that reflect your personality. Let's create your dream space!",
    avatar: "/images/users/user43.jpg",
    scanCount: 67,
    createdAt: "2024-03-15",
  },
  "denise-organizer": {
    name: "Denise Johnson", 
    bio: "Professional home organizer helping busy families create clutter-free, functional spaces. Closets, pantries, offices & whole-home solutions. Marie Kondo certified. Serving Bay Area.",
    avatar: "/images/users/user43.jpg",
    scanCount: 45,
    createdAt: "2024-03-14",
  },
  "denise-staging": {
    name: "Denise Johnson",
    bio: "Expert home stager helping properties sell faster and for higher prices. 10+ years experience in real estate staging. Transform your listing into buyers' dream home!",
    avatar: "/images/users/user43.jpg",
    scanCount: 47,
    createdAt: "2024-03-10",
  },
};

export default function BioDisplay() {
  const params = useParams();
  const bioId = params.id as string;
  const [loading, setLoading] = useState(true);
  const [bioData, setBioData] = useState<any>(null);

  useEffect(() => {
    const fetchBio = async () => {
      try {
        console.log('🔍 Fetching bio with ID:', bioId);
        
        // Fetch from Amplify API
        const { data: bio, errors } = await dataClient.models.Bio.get({ 
          bioId: bioId 
        });
        
        if (errors) {
          console.error('❌ GraphQL errors:', errors);
          setBioData(null);
          setLoading(false);
          return;
        }
        
        if (bio) {
          console.log('✅ Bio found:', bio);
          
          // Increment view count
          try {
            await dataClient.models.Bio.update({
              bioId: bioId,
              viewCount: (bio.viewCount || 0) + 1
            });
          } catch (err) {
            console.error('Failed to update view count:', err);
          }
          
          setBioData({
            name: bio.name,
            bio: bio.content,
            avatar: "/images/users/user43.jpg", // Default avatar for now
            scanCount: bio.viewCount || 0,
            createdAt: bio.createdAt ? new Date(bio.createdAt).toLocaleDateString() : new Date().toLocaleDateString(),
          });
        } else {
          // Check localStorage as fallback (for backwards compatibility)
          const localBio = localStorage.getItem(`bio-${bioId}`);
          
          if (localBio) {
            setBioData({
              name: "Denise",
              bio: localBio,
              avatar: "/images/users/user43.jpg",
              scanCount: 1,
              createdAt: new Date().toISOString().split('T')[0],
            });
          } else if (mockBios[bioId]) {
            // Use mock data as final fallback
            setBioData(mockBios[bioId]);
          } else {
            setBioData(null);
          }
        }
      } catch (error) {
        console.error('❌ Error fetching bio:', error);
        
        // Fallback to mock data if API fails
        if (mockBios[bioId]) {
          setBioData(mockBios[bioId]);
        } else {
          setBioData(null);
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchBio();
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
      alert("Link copied to clipboard!");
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
      <Box sx={{ maxWidth: 600, mx: "auto", mt: 8, px: 2 }}>
        <Card>
          <CardContent sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h3" color="error" gutterBottom>
              Bio Not Found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Sorry, this bio doesn't exist or has been removed.
            </Typography>
            <Button
              variant="contained"
              size="large"
              component={Link}
              href="/bio-generator"
              startIcon={<QrCode2Icon />}
            >
              Create Your Own Bio
            </Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", py: 4 }}>
      <Box sx={{ maxWidth: 600, mx: "auto", px: 2 }}>
        {/* Main Bio Card */}
        <Card sx={{ overflow: "visible", position: "relative" }}>
          {/* Header Banner */}
          <Box
            sx={{
              height: 120,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              position: "relative",
            }}
          >
            <Chip
              icon={<QrCode2Icon />}
              label="Scanned via QR Code"
              size="small"
              sx={{
                position: "absolute",
                top: 16,
                right: 16,
                bgcolor: "rgba(255,255,255,0.9)",
              }}
            />
            {/* Views and Date in top-right corner */}
            <Box sx={{ position: "absolute", top: 16, left: 16 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                <VisibilityIcon sx={{ color: "white", fontSize: 16, opacity: 0.9 }} />
                <Typography variant="caption" sx={{ color: "white", opacity: 0.9 }}>
                  {bioData.scanCount} views
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: "white", opacity: 0.8 }}>
                Created {bioData.createdAt}
              </Typography>
            </Box>
          </Box>

          {/* Avatar */}
          <Box sx={{ display: "flex", justifyContent: "center", mt: -6 }}>
            <Avatar
              src={bioData.avatar}
              sx={{
                width: 120,
                height: 120,
                border: "4px solid white",
                bgcolor: bioData.avatar ? "transparent" : "primary.main",
              }}
            >
              {!bioData.avatar && <PersonIcon sx={{ fontSize: 60 }} />}
            </Avatar>
          </Box>

          <CardContent sx={{ textAlign: "center", pt: 2 }}>
            {/* Name */}
            <Typography variant="h4" gutterBottom fontWeight="bold">
              {bioData.name || "Personal Bio"}
            </Typography>


            <Divider sx={{ my: 3 }} />

            {/* Bio Content */}
            <Box sx={{ textAlign: "left", mb: 4 }}>
              <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
                {bioData.bio}
              </Typography>
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
              <Button
                variant="contained"
                fullWidth
                startIcon={<ShareIcon />}
                onClick={handleShare}
              >
                Share This Bio
              </Button>
              <Button
                variant="outlined"
                fullWidth
                component={Link}
                href="/bio-generator"
                startIcon={<QrCode2Icon />}
              >
                Create Your Own
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* CTA Card */}
        <Card sx={{ mt: 3, bgcolor: "primary.main", color: "white" }}>
          <CardContent sx={{ textAlign: "center" }}>
            <Typography variant="h6" gutterBottom>
              Create Your Digital Business Card
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
              Join thousands of professionals using QR bios for networking
            </Typography>
            <Button
              variant="contained"
              sx={{ bgcolor: "white", color: "primary.main", "&:hover": { bgcolor: "grey.100" } }}
              component={Link}
              href="/bio-generator"
            >
              Get Started Free
            </Button>
          </CardContent>
        </Card>

        {/* Footer */}
        <Box sx={{ textAlign: "center", mt: 4, pb: 4 }}>
          <Typography variant="body2" color="text.secondary">
            Powered by MyQuickBio.me
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}