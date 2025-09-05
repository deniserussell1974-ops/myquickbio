"use client";

import * as React from "react";
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Button,
  Stack,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StarIcon from "@mui/icons-material/Star";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

const tiers = [
  {
    name: "Starter",
    icon: <StarIcon sx={{ fontSize: 40 }} />,
    price: "$4.99",
    period: "/month",
    description: "Perfect for trying out MyQuickBio",
    color: "#d4ffea",
    textColor: "#0b4d2f",
    features: [
      "1 Bio Page",
      "Basic QR Code",
      "500 character limit",
      "Standard themes",
      "Basic analytics",
    ],
    buttonText: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    icon: <RocketLaunchIcon sx={{ fontSize: 40 }} />,
    price: "$9.99",
    period: "/month",
    description: "For serious bio creators",
    color: "#eecbff",
    textColor: "#2d1b45",
    features: [
      "5 Bio Pages",
      "Custom QR Code designs",
      "1000 character limit",
      "Premium themes",
      "Advanced analytics",
      "Remove MyQuickBio branding",
      "Priority support",
    ],
    buttonText: "Go Pro",
    popular: true,
  },
  {
    name: "Business",
    icon: <AutoAwesomeIcon sx={{ fontSize: 40 }} />,
    price: "$24.99",
    period: "/month",
    description: "For teams and businesses",
    color: "#fff",
    textColor: "#2d1b45",
    borderColor: "#eecbff",
    features: [
      "Unlimited Bio Pages",
      "Custom QR Code with logo",
      "Unlimited characters",
      "Custom themes & CSS",
      "Real-time analytics dashboard",
      "White label solution",
      "Team collaboration",
      "API access",
      "24/7 Priority support",
    ],
    buttonText: "Contact Sales",
    popular: false,
  },
];

export default function SubscriptionPage() {
  const [selectedTier, setSelectedTier] = React.useState<string | null>(null);

  const handleSelectTier = (tierName: string) => {
    setSelectedTier(tierName);
    // Mock subscription flow
    alert(`You selected the ${tierName} plan! This would normally take you to checkout.`);
  };

  return (
    <Box sx={{ bgcolor: "#fafbfc", minHeight: "100vh", py: { xs: 4, md: 8 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: "2rem", md: "3rem" },
              background: "linear-gradient(90deg, #c77dff 0%, #7dd3c0 100%)",  // Deeper purple to teal gradient
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Choose Your Vibe ✨
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "#6b5a80",
              fontSize: { xs: "1rem", md: "1.2rem" },
              maxWidth: 600,
              mx: "auto",
            }}
          >
            Level up your digital presence with the perfect plan for you
          </Typography>
        </Box>

        {/* Pricing Cards */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          alignItems="stretch"
          sx={{ mb: 6, mt: 3 }}
        >
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              elevation={0}
              sx={{
                flex: 1,
                borderRadius: "24px",
                bgcolor: tier.color,
                border: tier.borderColor ? `3px solid ${tier.borderColor}` : "none",
                position: "relative",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                boxShadow: tier.popular
                  ? "0 12px 40px rgba(238, 203, 255, 0.3)"
                  : "0 4px 20px rgba(0,0,0,0.08)",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: tier.popular
                    ? "0 20px 60px rgba(238, 203, 255, 0.4)"
                    : "0 12px 40px rgba(0,0,0,0.12)",
                },
              }}
            >
              {tier.popular && (
                <Box
                  sx={{
                    bgcolor: "#2d1b45",
                    color: "white",
                    py: 0.8,
                    px: 2,
                    textAlign: "center",
                    borderRadius: "24px 24px 0 0",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                  }}
                >
                  Most Popular 🔥
                </Box>
              )}

              <CardContent 
                sx={{ 
                  p: { xs: 3, md: 4 }, 
                  textAlign: "center",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column"
                }}
              >
                {/* Icon */}
                <Box
                  sx={{
                    color: tier.textColor,
                    mb: 2,
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {tier.icon}
                </Box>

                {/* Tier Name */}
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    mb: 1,
                    color: tier.textColor,
                    fontSize: { xs: "1.8rem", md: "2.2rem" },
                  }}
                >
                  {tier.name}
                </Typography>

                {/* Description */}
                <Typography
                  variant="body2"
                  sx={{
                    mb: 3,
                    color: tier.textColor,
                    opacity: 0.8,
                    fontSize: "0.95rem",
                  }}
                >
                  {tier.description}
                </Typography>

                {/* Price */}
                <Box sx={{ mb: 3 }}>
                  <Typography
                    component="span"
                    sx={{
                      fontSize: { xs: "2.5rem", md: "3rem" },
                      fontWeight: 800,
                      color: tier.textColor,
                    }}
                  >
                    {tier.price}
                  </Typography>
                  <Typography
                    component="span"
                    sx={{
                      fontSize: "1.2rem",
                      color: tier.textColor,
                      opacity: 0.7,
                      ml: 0.5,
                    }}
                  >
                    {tier.period}
                  </Typography>
                </Box>

                {/* Features - flex grow to push button down */}
                <List sx={{ mb: 3, flexGrow: 1 }}>
                  {tier.features.map((feature, index) => (
                    <ListItem
                      key={index}
                      disableGutters
                      sx={{
                        py: 0.5,
                        justifyContent: "flex-start",
                        color: tier.textColor,
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <CheckCircleIcon
                          sx={{
                            fontSize: 20,
                            color: tier.textColor,
                            opacity: 0.7,
                          }}
                        />
                      </ListItemIcon>
                      <ListItemText
                        primary={feature}
                        primaryTypographyProps={{
                          fontSize: "0.95rem",
                          fontWeight: 500,
                        }}
                      />
                    </ListItem>
                  ))}
                </List>

                {/* CTA Button - now at the bottom */}
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => handleSelectTier(tier.name)}
                  sx={{
                    bgcolor: tier.name === "Pro" ? "#2d1b45" : tier.textColor,
                    color: tier.name === "Pro" ? "white" : tier.color,
                    borderRadius: "20px",
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 700,
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor:
                        tier.name === "Pro" ? "#1f1230" : tier.textColor,
                      transform: "translateY(-2px)",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    },
                  }}
                >
                  {tier.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {/* FAQ or Additional Info */}
        <Box
          sx={{
            textAlign: "center",
            p: 4,
            bgcolor: "white",
            borderRadius: "24px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, mb: 2, color: "#2d1b45" }}
          >
            All plans include 🎉
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            justifyContent="center"
            sx={{ color: "#6b5a80" }}
          >
            <Typography>✓ Instant QR generation</Typography>
            <Typography>✓ Mobile optimized</Typography>
            <Typography>✓ SSL security</Typography>
            <Typography>✓ 99.9% uptime</Typography>
          </Stack>
          <Typography
            sx={{ mt: 3, color: "#6b5a80", fontSize: "0.9rem" }}
          >
            Cancel anytime • No hidden fees • 7-day money back guarantee
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}