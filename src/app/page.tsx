import * as React from "react";
import { Box, Typography, Button, Card, CardContent, Grid, Container } from "@mui/material";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import Link from "next/link";

export default function Home() {
  return (
    <Box>
      {/* Hero Section */}
      <Box 
        sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 4, md: 8 },
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: { xs: 2, md: 3 } }}>
            <QrCode2Icon sx={{ fontSize: { xs: 60, md: 80 } }} />
          </Box>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2rem', md: '3.5rem' } }}>
            MyQuickBio
          </Typography>
          <Typography variant="h5" sx={{ mb: { xs: 3, md: 4 }, opacity: 0.9, fontWeight: 300, fontSize: { xs: '1.1rem', md: '1.5rem' } }}>
            Create your digital business card in seconds. Share it anywhere with a QR code.
          </Typography>
          <Button
            component={Link}
            href="/bio-generator"
            variant="contained"
            size="large"
            sx={{ 
              bgcolor: 'white', 
              color: 'primary.main', 
              px: 4, 
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 600,
              '&:hover': {
                bgcolor: 'grey.100'
              }
            }}
            startIcon={<QrCode2Icon />}
          >
            Create Your Bio & QR Code
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 700, mb: 2, fontSize: { xs: '1.8rem', md: '3rem' } }}>
          How It Works
        </Typography>
        <Typography variant="h6" sx={{ textAlign: 'center', color: 'text.secondary', mb: { xs: 4, md: 6 }, fontSize: { xs: '1rem', md: '1.25rem' } }}>
          Simple, fast, and effective digital business cards
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card 
              elevation={0} 
              sx={{ 
                height: '100%',
                textAlign: 'center',
                p: 3,
                border: '2px solid',
                borderColor: 'primary.light',
                borderRadius: 3,
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)'
                }
              }}
            >
              <CardContent>
                <Box sx={{ 
                  width: { xs: 60, md: 80 }, 
                  height: { xs: 60, md: 80 }, 
                  borderRadius: '50%', 
                  bgcolor: 'primary.main', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: { xs: 2, md: 3 }
                }}>
                  <Typography variant="h3" sx={{ color: 'white', fontWeight: 700, fontSize: { xs: '1.5rem', md: '3rem' } }}>1</Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, fontSize: { xs: '1.3rem', md: '1.5rem' } }}>
                  Create Your Bio
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Enter your name and tell your story in 500 characters. Perfect for professionals, freelancers, and businesses.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card 
              elevation={0} 
              sx={{ 
                height: '100%',
                textAlign: 'center',
                p: 3,
                border: '2px solid',
                borderColor: 'success.light',
                borderRadius: 3,
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)'
                }
              }}
            >
              <CardContent>
                <Box sx={{ 
                  width: 80, 
                  height: 80, 
                  borderRadius: '50%', 
                  bgcolor: 'success.main', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3 
                }}>
                  <Typography variant="h3" sx={{ color: 'white', fontWeight: 700 }}>2</Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                  Get Your QR Code
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Instantly generate a unique QR code that links to your bio. Download it as PNG for printing on business cards, flyers, or stickers.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card 
              elevation={0} 
              sx={{ 
                height: '100%',
                textAlign: 'center',
                p: 3,
                border: '2px solid',
                borderColor: 'warning.light',
                borderRadius: 3,
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)'
                }
              }}
            >
              <CardContent>
                <Box sx={{ 
                  width: 80, 
                  height: 80, 
                  borderRadius: '50%', 
                  bgcolor: 'warning.main', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3 
                }}>
                  <Typography variant="h3" sx={{ color: 'white', fontWeight: 700 }}>3</Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                  Share Everywhere
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Anyone can scan your QR code to instantly view your bio. Perfect for networking events, business meetings, or social media.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>


      {/* CTA Section */}
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Ready to Get Started?
          </Typography>
          <Typography variant="h6" sx={{ color: 'text.secondary', mb: 4 }}>
            Join hundreds of professionals already using MyQuickBio
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={Link}
              href="/bio-generator"
              variant="contained"
              size="large"
              startIcon={<QrCode2Icon />}
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
            >
              Create Your Bio
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}