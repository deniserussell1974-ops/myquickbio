"use client";

import * as React from "react";
import { Box, Typography } from "@mui/material";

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
        <Typography sx={{ color: '#6b5a80', fontSize: '0.95rem' }}>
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
      </Box>
    </>
  );
};

export default Footer;
