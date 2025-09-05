"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Container,
  Paper,
  Divider,
  CircularProgress,
  Alert,
  Button,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import Link from "next/link";
import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
import type { Schema } from "../../../../amplify/data/resource";
import outputs from "../../../../amplify_outputs.json";
import { useParams } from "next/navigation";

// Configure Amplify
Amplify.configure(outputs);

// Create data client
const client = generateClient<Schema>({
  authMode: "apiKey"
});

export default function BioPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [bio, setBio] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBio();
  }, [slug]);

  const fetchBio = async () => {
    try {
      // Fetch bio from DynamoDB via Amplify Data
      const { data, errors } = await client.models.Bio.get({ slug });

      if (errors) {
        console.error('GraphQL errors:', errors);
        setError("Bio not found");
        setLoading(false);
        return;
      }

      if (!data) {
        setError("Bio not found");
        setLoading(false);
        return;
      }

      setBio(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bio:', error);
      setError("Failed to load bio");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center' }}>
          <CircularProgress size={60} />
          <Typography variant="h6" sx={{ mt: 3 }}>
            Loading bio...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (error || !bio) {
    return (
      <Box sx={{ bgcolor: '#fafbfc', minHeight: '100vh', py: { xs: 4, md: 8 } }}>
        <Container maxWidth="sm">
          <Box sx={{ 
            textAlign: 'center',
            bgcolor: 'white',
            borderRadius: '24px',
            p: { xs: 4, md: 6 },
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
          }}>
            <Typography variant="h1" sx={{ fontSize: '4rem', mb: 2 }}>
              404 😅
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: '#2d1b45' }}>
              Oops! Bio not found
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: '#6b5a80', fontSize: '1.1rem' }}>
              This link might be broken or the bio was deleted. No worries though!
            </Typography>
            <Button
              component={Link}
              href="/bio-generator"
              variant="contained"
              startIcon={<QrCode2Icon />}
              size="large"
              sx={{
                bgcolor: '#eecbff',
                color: '#2d1b45',
                borderRadius: '30px',
                px: 5,
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 700,
                textTransform: 'none',
                '&:hover': {
                  bgcolor: '#e6b8ff',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              Create Your Own Bio 🚀
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#fafbfc', minHeight: '100vh', py: { xs: 4, md: 8 } }}>
      <Container maxWidth="sm">
        {/* Profile Header */}
        <Paper 
          elevation={0}
          sx={{ 
            bgcolor: '#eecbff',
            borderRadius: '24px',
            p: { xs: 4, md: 5 },
            mb: 4,
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(238, 203, 255, 0.25)'
          }}
        >
          <Box 
            sx={{ 
              width: { xs: 90, md: 110 }, 
              height: { xs: 90, md: 110 }, 
              borderRadius: '24px',
              bgcolor: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: { xs: 2, md: 3 },
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
          >
            <PersonIcon sx={{ fontSize: { xs: 50, md: 60 }, color: '#2d1b45' }} />
          </Box>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, fontSize: { xs: '2rem', md: '2.8rem' }, color: '#2d1b45' }}>
            {bio.name}
          </Typography>
          <Typography variant="subtitle1" sx={{ color: '#6b5a80', fontSize: '1.1rem' }}>
            Digital Bio
          </Typography>
        </Paper>

        {/* Bio Content - Professional styling for the actual bio */}
        <Card elevation={0} sx={{ 
          bgcolor: 'white',
          borderRadius: '20px',
          mb: 4,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
        }}>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography 
              variant="body1" 
              sx={{ 
                fontSize: { xs: '1.05rem', md: '1.15rem' },
                lineHeight: 1.8,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                color: '#374151'
              }}
            >
              {bio.bio}
            </Typography>
          </CardContent>
        </Card>

        {/* Footer Info */}
        <Box sx={{ textAlign: 'center', color: '#6b5a80' }}>
          {bio.createdAt && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
              <CalendarMonthIcon sx={{ fontSize: 20, mr: 1, color: '#d4ffea' }} />
              <Typography variant="body2" sx={{ fontSize: '0.95rem' }}>
                Created {new Date(bio.createdAt).toLocaleDateString()}
              </Typography>
            </Box>
          )}
          
          <Box sx={{ 
            bgcolor: '#d4ffea',
            borderRadius: '20px',
            p: 3,
            mt: 4
          }}>
            <Typography variant="body1" sx={{ mb: 2, color: '#0b4d2f', fontWeight: 600 }}>
              Want your own digital bio? 
            </Typography>
            <Button
              component={Link}
              href="/bio-generator"
              variant="contained"
              startIcon={<QrCode2Icon />}
              sx={{
                bgcolor: '#2d1b45',
                color: 'white',
                borderRadius: '20px',
                px: 4,
                py: 1.5,
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': {
                  bgcolor: '#1f1230',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              Create Your Bio & QR Code Here
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}