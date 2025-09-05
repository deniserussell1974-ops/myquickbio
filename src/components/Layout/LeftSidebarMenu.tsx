"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Typography } from "@mui/material";

interface LeftSidebarProps {
  toggleActive: () => void;
}

const LeftSidebarMenu: React.FC<LeftSidebarProps> = ({ toggleActive }) => {
  const pathname = usePathname();

  return (
    <>
      <Box className="leftSidebarDark hide-for-horizontal-nav">
        <Box className="left-sidebar-menu">
          <Box className="logo">
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography component={"span"} sx={{ fontSize: '1.8rem' }}>✨</Typography>
                <Typography component={"span"} className="title" sx={{ 
                  fontWeight: 800, 
                  fontSize: '1.2rem',
                  backgroundImage: 'linear-gradient(90deg, #c77dff 0%, #7dd3c0 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  ml: 1
                }}>
                  MyQuickBio
                </Typography>
              </Box>
            </Link>
          </Box>

          <Box 
            onClick={toggleActive}
            sx={{
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              p: 1
            }}
          >
            <Box sx={{ width: '25px', height: '3px', bgcolor: '#2d1b45', borderRadius: '2px', transition: 'all 0.3s' }} />
            <Box sx={{ width: '25px', height: '3px', bgcolor: '#2d1b45', borderRadius: '2px', transition: 'all 0.3s' }} />
            <Box sx={{ width: '25px', height: '3px', bgcolor: '#2d1b45', borderRadius: '2px', transition: 'all 0.3s' }} />
          </Box>

          <Box className="sidebar-inner">
            <Box className="sidebar-menu">
              <Typography
                className="sub-title"
                sx={{
                  display: "block",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  mt: 3,
                  mb: 2,
                  fontSize: '0.75rem',
                  letterSpacing: '0.05em',
                  color: '#6b5a80'
                }}
              >
                NAVIGATION
              </Typography>

              {/* Single Home Menu Item - Simplified Navigation */}
              <Box className="sidebar-single-menu" sx={{ mb: 1 }}>
                <Link
                  href="/"
                  className="sidebar-menu-link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "10px",
                    textDecoration: "none",
                    color: pathname === "/" || pathname === "/bio-generator" || pathname === "/subscription" ? "#2d1b45" : "#6b5a80",
                    backgroundColor: pathname === "/" || pathname === "/bio-generator" || pathname === "/subscription" ? "#eecbff30" : "transparent",
                    borderRadius: "16px",
                    transition: "all 0.3s ease",
                    border: pathname === "/" || pathname === "/bio-generator" || pathname === "/subscription" ? "2px solid #eecbff" : "2px solid transparent"
                  }}
                >
                  <Box sx={{ 
                    width: 36,
                    height: 36,
                    borderRadius: '10px',
                    bgcolor: pathname === "/" || pathname === "/bio-generator" || pathname === "/subscription" ? '#eecbff' : '#d4ffea20',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <i 
                      className="material-symbols-outlined" 
                      style={{ 
                        fontSize: "22px",
                        color: pathname === "/" || pathname === "/bio-generator" || pathname === "/subscription" ? '#2d1b45' : '#0b4d2f'
                      }}
                    >
                      home
                    </i>
                  </Box>
                  <Typography component="span" className="title" sx={{ 
                    fontWeight: pathname === "/" || pathname === "/bio-generator" || pathname === "/subscription" ? 700 : 500,
                    fontSize: '1rem',
                    ml: 2,
                    display: 'inline-block'
                  }}>
                    Home
                  </Typography>
                  {(pathname === "/" || pathname === "/bio-generator" || pathname === "/subscription") && (
                    <Typography component="span" className="title" sx={{ ml: 'auto' }}>
                      ✨
                    </Typography>
                  )}
                </Link>
              </Box>


              {/* Future menu items will be added here by AI as features are built */}
              
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default LeftSidebarMenu;