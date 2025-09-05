"use client";

import * as React from "react";
import {
  Button,
  Box,
  Typography,
  FormControl,
  TextField,
  Collapse,
  Container,
  Paper,
} from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';

const SignInForm: React.FC = () => {
  const router = useRouter();
  const [showEmailLogin, setShowEmailLogin] = React.useState(false);

  // Mock login handler for social buttons
  const handleSocialLogin = () => {
    // Store mock user
    localStorage.setItem("mockUser", JSON.stringify({
      name: "Johnny",
      email: "johnny@example.com",
      avatar: "J"
    }));
    
    // Set authentication in localStorage (like Amplify does)
    localStorage.setItem("isAuthenticated", "true");
    
    // Redirect to home
    router.push("/");
  };

  // Mock login handler for form submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Store mock user
    localStorage.setItem("mockUser", JSON.stringify({
      name: "Johnny",
      email: "johnny@example.com",
      avatar: "J"
    }));
    
    // Set authentication in localStorage (like Amplify does)
    localStorage.setItem("isAuthenticated", "true");
    
    // Redirect to home
    router.push("/");
  };

  const toggleEmailLogin = () => {
    setShowEmailLogin(!showEmailLogin);
  };
  return (
    <Box
      sx={{
        height: '100vh',
        width: '100vw',
        background: 'linear-gradient(135deg, #eecbff 0%, #d4ffea 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'fixed',
        top: 0,
        left: 0
      }}
    >
      <Container maxWidth="sm" sx={{ height: '100%', display: 'flex', alignItems: 'center' }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4, md: 5 },
            borderRadius: '24px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            bgcolor: 'white',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            '&::-webkit-scrollbar': {
              width: '6px',
            },
            '&::-webkit-scrollbar-track': {
              bgcolor: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              bgcolor: '#eecbff50',
              borderRadius: '3px',
            }
          }}
        >
          {/* Logo and Title */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
              <Typography sx={{ fontSize: '2rem', mr: 0.5 }}>✨</Typography>
              <Typography sx={{ 
                fontWeight: 800, 
                fontSize: '1.5rem',
                background: 'linear-gradient(90deg, #eecbff 0%, #d4ffea 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                MyQuickBio
              </Typography>
            </Box>
            
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 0.5,
                color: '#2d1b45'
              }}
            >
              Welcome Back! 👋
            </Typography>
            <Typography sx={{ color: '#6b5a80', fontSize: '0.9rem' }}>
              Sign in to manage your digital bio
            </Typography>
          </Box>

          {/* Google Sign In */}
          <Box sx={{ mb: 2 }}>
            <Button
              variant="outlined"
              onClick={handleSocialLogin}
              sx={{
                width: "100%",
                borderRadius: "20px",
                padding: "10px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                border: '2px solid #eecbff',
                bgcolor: '#eecbff10',
                color: '#2d1b45',
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem',
                '&:hover': {
                  border: '2px solid #eecbff',
                  bgcolor: '#eecbff30'
                }
              }}
            >
              <Image
                src="/images/icons/google.svg"
                alt="google"
                width={25}
                height={25}
              />
              Continue with Google
            </Button>
          </Box>

          {/* Divider */}
          <Box sx={{ my: 2, textAlign: "center" }}>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#6b5a80',
                fontSize: "14px",
                mb: 2,
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: 0,
                  top: '50%',
                  width: '35%',
                  height: '1px',
                  bgcolor: '#eecbff50'
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  right: 0,
                  top: '50%',
                  width: '35%',
                  height: '1px',
                  bgcolor: '#eecbff50'
                }
              }}
            >
              or
            </Typography>
            
            {/* Toggle for email login */}
            <Button
              onClick={toggleEmailLogin}
              startIcon={<EmailIcon />}
              sx={{
                textTransform: "none",
                color: '#0b4d2f',
                fontSize: "14px",
                fontWeight: 600,
                bgcolor: '#d4ffea30',
                px: 3,
                py: 1,
                borderRadius: '20px',
                "&:hover": {
                  bgcolor: '#d4ffea50'
                }
              }}
            >
              {showEmailLogin ? 'Hide email login' : 'Use email instead'}
            </Button>
          </Box>

          {/* Collapsible email form */}
          <Collapse in={showEmailLogin}>
            <Box 
              component="form" 
              onSubmit={handleFormSubmit}
            >
              <Box mb={2}>
                <FormControl fullWidth>
                  <Typography
                    component="label"
                    sx={{
                      fontWeight: 600,
                      fontSize: "14px",
                      mb: 1,
                      display: "block",
                      color: '#2d1b45'
                    }}
                  >
                    Email Address
                  </Typography>

                  <TextField
                    placeholder="your@email.com"
                    variant="outlined"
                    id="email"
                    name="email"
                    InputProps={{
                      startAdornment: <EmailIcon sx={{ mr: 1, color: '#6b5a80' }} />
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "16px",
                        bgcolor: '#fafbfc',
                        "& fieldset": {
                          borderColor: '#eecbff50',
                          borderWidth: '2px'
                        },
                        "&:hover fieldset": {
                          borderColor: '#eecbff',
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: '#eecbff',
                        },
                      },
                    }}
                  />
                </FormControl>
              </Box>

              <Box mb={2}>
                <FormControl fullWidth>
                  <Typography
                    component="label"
                    sx={{
                      fontWeight: 600,
                      fontSize: "14px",
                      mb: 1,
                      display: "block",
                      color: '#2d1b45'
                    }}
                  >
                    Password
                  </Typography>

                  <TextField
                    placeholder="Enter your password"
                    variant="outlined"
                    type="password"
                    id="password"
                    name="password"
                    InputProps={{
                      startAdornment: <LockIcon sx={{ mr: 1, color: '#6b5a80' }} />
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "16px",
                        bgcolor: '#fafbfc',
                        "& fieldset": {
                          borderColor: '#eecbff50',
                          borderWidth: '2px'
                        },
                        "&:hover fieldset": {
                          borderColor: '#eecbff',
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: '#eecbff',
                        },
                      },
                    }}
                  />
                </FormControl>
              </Box>

              <Box mb={1.5} sx={{ textAlign: 'right' }}>
                <Link
                  href="/authentication/forgot-password/"
                  style={{
                    fontWeight: 600,
                    fontSize: '13px',
                    color: '#6b5a80',
                    textDecoration: 'none'
                  }}
                >
                  Forgot Password?
                </Link>
              </Box>

              <Box mb={2}>
                <Button
                  type="submit"
                  variant="contained" 
                  sx={{
                    textTransform: "none",
                    borderRadius: "20px",
                    fontWeight: 700,
                    fontSize: '1rem',
                    padding: "10px 24px",
                    width: "100%",
                    bgcolor: '#eecbff',
                    color: '#2d1b45',
                    boxShadow: 'none',
                    '&:hover': {
                      bgcolor: '#e6b8ff',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(238, 203, 255, 0.4)'
                    }
                  }}
                >
                  Sign In 🚀
                </Button>
              </Box>

              <Typography sx={{ textAlign: 'center', color: '#6b5a80' }}>
                Don't have an account?{" "}
                <Link
                  href="/authentication/sign-up/"
                  style={{
                    fontWeight: 600,
                    color: '#0b4d2f',
                    textDecoration: 'none'
                  }}
                >
                  Sign Up
                </Link>
              </Typography>
            </Box>
          </Collapse>
        </Paper>
      </Container>
    </Box>
  );
};

export default SignInForm;
