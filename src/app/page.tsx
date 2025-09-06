"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { Box, Typography, Button, Card, CardContent, Container } from "@mui/material";
import Grid from "@mui/material/Grid";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Link from "next/link";

export default function Home() {
  const [existingBioSlug, setExistingBioSlug] = useState<string | null>(null);
  
  useEffect(() => {
    // Check if user has an existing bio
    const storedBio = localStorage.getItem('myQuickBio');
    if (storedBio) {
      try {
        const bioData = JSON.parse(storedBio);
        setExistingBioSlug(bioData.slug);
      } catch (error) {
        console.error('Error parsing stored bio:', error);
      }
    }
  }, []);
  
  return (
    <Box sx={{ bgcolor: '#fafbfc' }}>
      {/* Hero Section */}
      <Box 
        sx={{ 
          bgcolor: '#eecbff',
          color: '#2d1b45',
          py: { xs: 5, md: 10 },
          textAlign: 'center',
          borderRadius: '0 0 40px 40px',
          boxShadow: '0 8px 32px rgba(238, 203, 255, 0.25)'
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <Box sx={{ 
              bgcolor: 'white', 
              p: 1.5, 
              borderRadius: '16px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)'
            }}>
              <QrCode2Icon sx={{ fontSize: { xs: 40, md: 50 }, color: '#eecbff' }} />
            </Box>
          </Box>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 1.5, fontSize: { xs: '2rem', md: '2.8rem' } }}>
            MyQuickBio ✨
          </Typography>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 400, fontSize: { xs: '1rem', md: '1.2rem' } }}>
            Your digital vibe check in seconds. Share your story with a simple scan! 
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 2 },
            alignItems: 'center',
            justifyContent: 'center',
            width: { xs: '100%', sm: 'auto' }
          }}>
            <Button
              component={Link}
              href={existingBioSlug ? `/bio/${existingBioSlug}` : "/bio-generator"}
              variant="contained"
              size="large"
              startIcon={existingBioSlug ? <VisibilityIcon /> : <QrCode2Icon />}
              sx={{ 
                bgcolor: '#d4ffea', 
                color: '#0b4d2f',
                px: 4, 
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 700,
                borderRadius: '30px',
                textTransform: 'none',
                boxShadow: '0 8px 24px rgba(212, 255, 234, 0.5)',
                width: { xs: '280px', sm: 'auto' },
                '&:hover': {
                  bgcolor: '#b9f3d1',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 32px rgba(212, 255, 234, 0.6)'
                }
              }}
            >
              {existingBioSlug ? "View Your Bio 👀" : "Create Your Bio & QR Code 🚀"}
            </Button>
            {/* Edit Bio button temporarily disabled - not working
            {existingBioSlug && (
              <Button
                component={Link}
                href="/bio-generator"
                variant="outlined"
                size="large"
                sx={{ 
                  color: '#2d1b45',
                  borderColor: '#2d1b45',
                  px: 4, 
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 700,
                  borderRadius: '30px',
                  textTransform: 'none',
                  width: { xs: '280px', sm: 'auto' },
                  '&:hover': {
                    borderColor: '#2d1b45',
                    bgcolor: 'rgba(45, 27, 69, 0.05)'
                  }
                }}
              >
                Edit Bio ✏️
              </Button>
            )} */}
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h3" sx={{ 
          textAlign: 'center', 
          fontWeight: 800, 
          mb: 1.5, 
          fontSize: { xs: '1.8rem', md: '2.5rem' }, 
          background: "linear-gradient(90deg, #c77dff 0%, #7dd3c0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          How It Works 💫
        </Typography>
        <Typography variant="h6" sx={{ textAlign: 'center', color: '#6b5a80', mb: { xs: 4, md: 5 }, fontSize: { xs: '1rem', md: '1.1rem' } }}>
          Three simple steps to your digital presence
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          <Grid size={{ xs: 12, sm: 10, md: 4 }}>
            <Card 
              elevation={0} 
              sx={{ 
                height: '100%',
                textAlign: 'center',
                p: 3,
                bgcolor: '#fff',
                borderRadius: '24px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 40px rgba(238, 203, 255, 0.3)'
                }
              }}
            >
              <CardContent>
                <Box sx={{ 
                  width: { xs: 60, md: 70 }, 
                  height: { xs: 60, md: 70 }, 
                  borderRadius: '24px', 
                  bgcolor: '#eecbff', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: { xs: 2, md: 3 },
                  boxShadow: '0 8px 24px rgba(238, 203, 255, 0.4)'
                }}>
                  <Typography variant="h3" sx={{ color: '#2d1b45', fontWeight: 800, fontSize: { xs: '1.5rem', md: '2rem' } }}>1</Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.2rem', md: '1.3rem' }, color: '#2d1b45' }}>
                  Write Your Story ✍️
                </Typography>
                <Typography variant="body1" sx={{ color: '#6b5a80', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  Drop your bio in 500 characters or less. Keep it short, sweet, and totally you!
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, sm: 10, md: 4 }}>
            <Card 
              elevation={0} 
              sx={{ 
                height: '100%',
                textAlign: 'center',
                p: 3,
                bgcolor: '#fff',
                borderRadius: '24px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 40px rgba(212, 255, 234, 0.3)'
                }
              }}
            >
              <CardContent>
                <Box sx={{ 
                  width: { xs: 60, md: 70 }, 
                  height: { xs: 60, md: 70 }, 
                  borderRadius: '24px', 
                  bgcolor: '#d4ffea', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: { xs: 2, md: 3 },
                  boxShadow: '0 8px 24px rgba(212, 255, 234, 0.4)'
                }}>
                  <Typography variant="h3" sx={{ color: '#0b4d2f', fontWeight: 800, fontSize: { xs: '1.5rem', md: '2rem' } }}>2</Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.2rem', md: '1.3rem' }, color: '#2d1b45' }}>
                  Get Your QR Code 📱
                </Typography>
                <Typography variant="body1" sx={{ color: '#6b5a80', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  Instant QR magic! Download as PNG or SVG and slap it on anything - cards, stickers, whatever!
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, sm: 10, md: 4 }}>
            <Card 
              elevation={0} 
              sx={{ 
                height: '100%',
                textAlign: 'center',
                p: 3,
                bgcolor: '#fff',
                borderRadius: '24px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 40px rgba(238, 203, 255, 0.3)'
                }
              }}
            >
              <CardContent>
                <Box sx={{ 
                  width: { xs: 60, md: 70 }, 
                  height: { xs: 60, md: 70 }, 
                  borderRadius: '24px', 
                  bgcolor: '#eecbff', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: { xs: 2, md: 3 },
                  boxShadow: '0 8px 24px rgba(238, 203, 255, 0.4)'
                }}>
                  <Typography variant="h3" sx={{ color: '#2d1b45', fontWeight: 800, fontSize: { xs: '1.5rem', md: '2rem' } }}>3</Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.2rem', md: '1.3rem' }, color: '#2d1b45' }}>
                  Share & Connect 🎯
                </Typography>
                <Typography variant="body1" sx={{ color: '#6b5a80', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  People scan, boom - they're on your bio page. Perfect for IRL meetups or sliding into LinkedIn DMs!
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>


      {/* CTA Section */}
      <Box sx={{ 
        py: { xs: 6, md: 10 }, 
        textAlign: 'center',
        bgcolor: '#d4ffea',
        borderRadius: '40px 40px 0 0',
        mt: 6
      }}>
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3.5rem' }, color: '#0b4d2f' }}>
            Ready to level up? 🌟
          </Typography>
          <Typography variant="h6" sx={{ color: '#1a6943', mb: 5, fontSize: { xs: '1.1rem', md: '1.4rem' } }}>
            Join the squad of creators already sharing their vibe
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={Link}
              href="/bio-generator"
              variant="contained"
              size="large"
              startIcon={<QrCode2Icon />}
              sx={{ 
                px: 5, 
                py: 2, 
                fontSize: '1.2rem',
                fontWeight: 700,
                bgcolor: '#2d1b45',
                color: 'white',
                borderRadius: '30px',
                textTransform: 'none',
                boxShadow: '0 8px 24px rgba(45, 27, 69, 0.3)',
                '&:hover': {
                  bgcolor: '#1f1230',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 32px rgba(45, 27, 69, 0.4)'
                }
              }}
            >
              Let's Go! 🚀
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}