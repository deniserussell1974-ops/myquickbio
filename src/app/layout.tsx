import "swiper/css";
import "swiper/css/bundle";
import 'remixicon/fonts/remixicon.css';
import 'react-datetime-picker/dist/DateTimePicker.css';
import 'react-calendar/dist/Calendar.css';
import 'react-clock/dist/Clock.css';
import '../../node_modules/boxicons/css/boxicons.min.css';
import '../../styles/front-pages.css';
import "../../styles/control-panel.css";
import "../../styles/left-sidebar-menu.css";
import "../../styles/top-navbar.css";
import "../../styles/crypto-dashboard.css";
import "../../styles/chat.css";
import "../../styles/horizontal-navbar.css";
import "../../styles/globals.css";

// globals dark Mode CSS
import "../../styles/dark.css";
// globals RTL Mode CSS
import "../../styles/rtl.css";

import * as React from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "@/theme";
import LayoutProvider from "@/providers/LayoutProvider";

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "MyQuickBio - Digital Business Card via QR Code",
  description: "Create your digital bio, get a QR code, and share your story with a simple scan. Perfect for networking, events, and marketing materials.",
  keywords: "digital business card, QR code, bio generator, personal profile, networking, digital marketing",
  authors: [{ name: "MyQuickBio" }],
  creator: "MyQuickBio",
  publisher: "MyQuickBio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://myquickbio.me'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "MyQuickBio - Digital Business Card via QR Code",
    description: "Create your digital bio, get a QR code, and share your story with a simple scan. Perfect for networking, events, and marketing materials.",
    url: 'https://myquickbio.me',
    siteName: 'MyQuickBio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MyQuickBio - Create Your Digital Business Card',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "MyQuickBio - Digital Business Card via QR Code",
    description: "Create your digital bio, get a QR code, and share your story with a simple scan.",
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
      </head>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <ThemeProvider theme={theme}>
            {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
            <CssBaseline />

            <LayoutProvider>{props.children}</LayoutProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
