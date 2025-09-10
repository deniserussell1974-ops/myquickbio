"use client";

import * as React from "react";
import { Box, Typography, Link } from "@mui/material";
import EmailIcon from '@mui/icons-material/Email';
import FeedbackIcon from '@mui/icons-material/Feedback';

const Footer: React.FC = () => {
  return (
    <>
      <Box
        className="footer-area"
        sx={{
          textAlign: "center",
          bgcolor: "#fff",  // White background
          borderTop: '2px solid #eecbff30',
          borderRadius: "20px 20px 0 0",
          padding: "15px 25px",
          mt: 3
        }}
      >
        <Typography sx={{ color: '#6b5a80', fontSize: '0.95rem', mb: 1 }}>
          © 2025{" "}
          <span style={{ 
            fontWeight: 700,
            backgroundImage: 'linear-gradient(90deg, #c77dff 0%, #7dd3c0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            MyQuickBio
          </span>
          {" "}• Proudly Owned by{" "}
          <span style={{ fontWeight: 600, color: '#2d1b45' }}>
            Denise
          </span>
        </Typography>
        
        {/* Feedback Link */}
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 3 }}>
          <Link
            href="mailto:feedback@myquickbio.me?subject=MyQuickBio Feedback"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              color: '#0b4d2f',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'all 0.3s',
              '&:hover': {
                color: '#c77dff',
                transform: 'translateY(-1px)'
              }
            }}
          >
            <FeedbackIcon sx={{ fontSize: 18 }} />
            Send Feedback
          </Link>
          
          <Link
            href="mailto:support@myquickbio.me?subject=MyQuickBio Support"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              color: '#0b4d2f',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'all 0.3s',
              '&:hover': {
                color: '#c77dff',
                transform: 'translateY(-1px)'
              }
            }}
          >
            <EmailIcon sx={{ fontSize: 18 }} />
            Contact Support
          </Link>
        </Box>
      </Box>
    </>
  );
};

export default Footer;
