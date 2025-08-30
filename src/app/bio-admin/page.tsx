"use client";

import React, { useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  IconButton,
  Chip,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import Link from "next/link";

// Mock data - Denise's multiple bios
const mockBiosData = [
  {
    id: "denise-designer",
    name: "Denise - Interior Designer",
    bio: "Creative interior designer with 8+ years transforming spaces. Residential & commercial design. Specializing in modern, functional aesthetics that reflect your personality. Let's create your dream space!",
    scanCount: 67,
    createdAt: "Mar-15",
    status: "active",
    avatar: "/images/users/user43.jpg",
  },
  {
    id: "denise-organizer",
    name: "Denise - Home Organizer", 
    bio: "Professional home organizer helping busy families create clutter-free, functional spaces. Closets, pantries, offices & whole-home solutions. Marie Kondo certified. Serving Bay Area.",
    scanCount: 45,
    createdAt: "Mar-10",
    status: "active",
    avatar: "/images/users/user43.jpg",
  },
  {
    id: "denise-staging",
    name: "Denise - Home Staging",
    bio: "Expert home stager helping properties sell faster and for higher prices. 10+ years experience in real estate staging. Transform your listing into buyers' dream home!",
    scanCount: 47,
    createdAt: "Mar-08",
    status: "inactive",
    avatar: "/images/users/user43.jpg",
  },
];

export default function BioAdmin() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedBio, setSelectedBio] = useState<string | null>(null);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, bioId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedBio(bioId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedBio(null);
  };

  const handleDelete = () => {
    alert(`Deleting bio: ${selectedBio}`);
    handleMenuClose();
  };

  // Calculate stats
  const totalBios = mockBiosData.length;
  const totalScans = mockBiosData.reduce((acc, bio) => acc + bio.scanCount, 0);
  const activeBios = mockBiosData.filter(bio => bio.status === "active").length;
  const avgScansPerBio = Math.round(totalScans / totalBios);

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Bio Management Dashboard
        </Typography>
        <Button
          variant="contained"
          startIcon={<QrCode2Icon />}
          component={Link}
          href="/bio-generator"
        >
          + CREATE NEW BIO
        </Button>
      </Box>

      {/* Horizontal Stats Bar */}
      <Box sx={{ 
        display: "flex", 
        alignItems: "center", 
        gap: 4, 
        mb: 3,
        p: 2,
        bgcolor: "grey.50",
        borderRadius: 2
      }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <PersonIcon color="primary" />
          <Typography variant="h6" fontWeight="bold">{totalBios}</Typography>
          <Typography variant="body2" color="text.secondary">Bios Created</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">•</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <VisibilityIcon color="success" />
          <Typography variant="h6" fontWeight="bold">{totalScans}</Typography>
          <Typography variant="body2" color="text.secondary">Total Views</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">•</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="h6" fontWeight="bold" sx={{ color: "success.main" }}>🟢</Typography>
          <Typography variant="h6" fontWeight="bold">{activeBios}</Typography>
          <Typography variant="body2" color="text.secondary">Active</Typography>
        </Box>
      </Box>

      {/* Compact Bio List */}
      <Card>
        <CardContent>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
            <Typography variant="h6">My Bios</Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              <IconButton>
                <SearchIcon />
              </IconButton>
              <IconButton>
                <FilterListIcon />
              </IconButton>
            </Box>
          </Box>

          {mockBiosData.map((bio) => (
            <Box 
              key={bio.id} 
              sx={{ 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "space-between",
                py: 2,
                borderBottom: "1px solid",
                borderColor: "divider",
                "&:last-child": { borderBottom: "none" }
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
                <Avatar src={bio.avatar} sx={{ width: 40, height: 40 }} />
                <Typography variant="body1" fontWeight="500">
                  {bio.name}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <VisibilityIcon fontSize="small" color="action" />
                  <Typography variant="body2">{bio.scanCount}</Typography>
                </Box>
                
                <Chip
                  label={bio.status === "active" ? "Active" : "Inactive"}
                  size="small"
                  color={bio.status === "active" ? "success" : "default"}
                  sx={{ minWidth: 70 }}
                />
                
                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 60 }}>
                  {bio.createdAt}
                </Typography>
                
                <IconButton 
                  size="small" 
                  onClick={(e) => handleMenuOpen(e, bio.id)}
                >
                  <MoreVertIcon />
                </IconButton>
              </Box>
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem component={Link} href={`/bio/${selectedBio}`}>
          <VisibilityIcon fontSize="small" sx={{ mr: 1 }} /> View
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <QrCode2Icon fontSize="small" sx={{ mr: 1 }} /> Download QR
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: "error.main" }}>
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>
    </Box>
  );
}