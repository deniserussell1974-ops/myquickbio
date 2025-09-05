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
import type { Schema } from "@/amplify/data/resource";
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
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || "Bio not found"}
        </Alert>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>
            This bio doesn't exist
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            The bio you're looking for might have been removed or the link is incorrect.
          </Typography>
          <Button
            component={Link}
            href="/bio-generator"
            variant="contained"
            startIcon={<QrCode2Icon />}
            size="large"
          >
            Create Your Own Bio
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 3, md: 6 } }}>
      {/* Profile Header */}
      <Paper 
        elevation={0}
        sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 3,
          p: { xs: 3, md: 4 },
          mb: 3,
          textAlign: 'center',
          color: 'white'
        }}
      >
        <Box 
          sx={{ 
            width: { xs: 80, md: 100 }, 
            height: { xs: 80, md: 100 }, 
            borderRadius: '50%',
            bgcolor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: { xs: 2, md: 3 }
          }}
        >
          <PersonIcon sx={{ fontSize: { xs: 40, md: 50 }, color: 'primary.main' }} />
        </Box>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.8rem', md: '2.5rem' } }}>
          {bio.name}
        </Typography>
        <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
          Digital Business Card
        </Typography>
      </Paper>

      {/* Bio Content */}
      <Card elevation={0} sx={{ border: '2px solid', borderColor: 'divider', borderRadius: 3, mb: 3 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Typography 
            variant="body1" 
            sx={{ 
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.8,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word'
            }}
          >
            {bio.bio}
          </Typography>
        </CardContent>
      </Card>

      {/* Footer Info */}
      <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>
        {bio.createdAt && (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <CalendarMonthIcon sx={{ fontSize: 18, mr: 1 }} />
            <Typography variant="body2">
              Created {new Date(bio.createdAt).toLocaleDateString()}
            </Typography>
          </Box>
        )}
        
        <Divider sx={{ my: 3 }} />
        
        <Typography variant="body2" sx={{ mb: 2 }}>
          Want to create your own digital business card?
        </Typography>
        <Button
          component={Link}
          href="/bio-generator"
          variant="outlined"
          startIcon={<QrCode2Icon />}
          size="small"
        >
          Create Your Bio
        </Button>
      </Box>
    </Container>
  );
}