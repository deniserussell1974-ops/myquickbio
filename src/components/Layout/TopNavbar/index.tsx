// File path: /styles/top-navbar.scss

"use client";

import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, IconButton, Box, Typography, Tooltip, Button, Menu, MenuItem, Divider } from "@mui/material";
import Link from "next/link";
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import CardMembershipIcon from '@mui/icons-material/CardMembership';

interface TopNavbarProps {
  toggleActive: () => void;
}

const TopNavbar: React.FC<TopNavbarProps> = ({ toggleActive }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [user, setUser] = useState<any>(null);
  const open = Boolean(anchorEl);

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('mockUser');
    localStorage.removeItem('isAuthenticated');
    setUser(null);
    handleClose();
    window.location.href = '/authentication/sign-in';
  };

  useEffect(() => {
    // Check for logged in user
    const mockUser = localStorage.getItem('mockUser');
    if (mockUser) {
      setUser(JSON.parse(mockUser));
    }

    // Listen for storage changes (when user logs in from another component)
    const handleStorageChange = () => {
      const mockUser = localStorage.getItem('mockUser');
      if (mockUser) {
        setUser(JSON.parse(mockUser));
      } else {
        setUser(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Check periodically for auth changes (for same-tab updates)
    const interval = setInterval(() => {
      const mockUser = localStorage.getItem('mockUser');
      if (mockUser) {
        const parsedUser = JSON.parse(mockUser);
        setUser((currentUser: any) => {
          if (!currentUser || currentUser.email !== parsedUser.email) {
            return parsedUser;
          }
          return currentUser;
        });
      } else {
        setUser((currentUser: any) => currentUser ? null : currentUser);
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []); // Empty dependency array - run once on mount

  useEffect(() => {
    let elementId = document.getElementById("navbar");
    document.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        elementId?.classList.add("sticky");
      } else {
        elementId?.classList.remove("sticky");
      }
    });
  });

  return (
    <>
      <div className="top-navbar-dark">
        <AppBar
          id="navbar"
          color="inherit"
          sx={{
            backgroundColor: "#fff",
            boxShadow: "0 2px 10px rgba(238, 203, 255, 0.15)",
            borderRadius: "0 0 20px 20px",
            py: { xs: "15px", sm: "3px" },
            px: "0 !important",
            width: "initial",
            zIndex: "489",
            borderBottom: '2px solid #eecbff20'
          }}
          className="top-navbar"
        >
          <Box className="top-navbar-content">
            <Toolbar
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                px: { xs: 2, md: 3 }
              }}
            >
              {/* Left side - Menu Toggle */}
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Tooltip title="Menu" arrow>
                  <IconButton
                    size="small"
                    edge="start"
                    onClick={toggleActive}
                    sx={{
                      bgcolor: '#d4ffea20',
                      color: '#0b4d2f',
                      '&:hover': {
                        bgcolor: '#d4ffea40'
                      }
                    }}
                  >
                    <i className="material-symbols-outlined">menu</i>
                  </IconButton>
                </Tooltip>
              </Box>

              {/* Right side actions */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {/* Create Bio CTA for mobile */}
                <Link href="/bio-generator" style={{ textDecoration: 'none' }}>
                  <Box
                    sx={{
                      bgcolor: '#d4ffea',
                      color: '#0b4d2f',
                      px: 3,
                      py: 1,
                      borderRadius: '20px',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      display: { xs: 'none', sm: 'block' },
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: '#b9f3d1',
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    Create Bio 🚀
                  </Box>
                </Link>

                {/* Profile Button with Dropdown */}
                <Tooltip title="Account" arrow>
                  <IconButton
                    onClick={handleProfileClick}
                    sx={{
                      bgcolor: '#eecbff20',
                      color: '#2d1b45',
                      '&:hover': {
                        bgcolor: '#eecbff40'
                      }
                    }}
                  >
                    <PersonIcon />
                  </IconButton>
                </Tooltip>

                {/* Profile Dropdown Menu */}
                <Menu
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                  PaperProps={{
                    sx: {
                      mt: 1,
                      borderRadius: '12px',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                      minWidth: 200
                    }
                  }}
                >
                  <MenuItem 
                    disabled
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center',
                      gap: 1,
                      pb: 1
                    }}
                  >
                    <AccountCircleIcon sx={{ color: user ? '#eecbff' : '#6b5a80', fontSize: 32 }} />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#2d1b45' }}>
                        {user ? `Welcome!` : 'Guest User'}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#6b5a80' }}>
                        {user ? user.email : 'Not signed in'}
                      </Typography>
                    </Box>
                  </MenuItem>
                  
                  <Divider sx={{ my: 1 }} />
                  
                  {!user && (
                    <MenuItem
                      component={Link}
                      href="/authentication/sign-in"
                      onClick={handleClose}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        px: 2,
                        py: 1.5,
                        '&:hover': {
                          bgcolor: '#d4ffea20'
                        }
                      }}
                    >
                      <PersonIcon sx={{ fontSize: 20, color: '#0b4d2f' }} />
                      <Typography>Sign In</Typography>
                    </MenuItem>
                  )}
                  
                  {user && (
                    <MenuItem
                      component={Link}
                      href="/subscription"
                      onClick={handleClose}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        px: 2,
                        py: 1.5,
                        '&:hover': {
                          bgcolor: '#eecbff20'
                        }
                      }}
                    >
                      <CardMembershipIcon sx={{ fontSize: 20, color: '#eecbff' }} />
                      <Typography>Subscription</Typography>
                    </MenuItem>
                  )}
                  
                  {user && (
                    <MenuItem
                      onClick={handleLogout}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        px: 2,
                        py: 1.5,
                        '&:hover': {
                          bgcolor: '#ffebeb'
                        }
                      }}
                    >
                      <LogoutIcon sx={{ fontSize: 20, color: '#d32f2f' }} />
                      <Typography>Logout</Typography>
                    </MenuItem>
                  )}
                </Menu>
              </Box>
            </Toolbar>
          </Box>
        </AppBar>
      </div>
    </>
  );
};

export default TopNavbar;
