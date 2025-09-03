"use client";

import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '@/amplify/data/resource';
import outputs from '@/amplify_outputs.json';
import { useEffect } from 'react';

// Configure Amplify globally
Amplify.configure(outputs);

// Create the data client
export const dataClient = generateClient<Schema>({
  authMode: 'apiKey' // Using API key for public access
});

export default function AmplifyProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    console.log('🚀 Amplify configured with API endpoint:', outputs.data?.url);
  }, []);

  return <>{children}</>;
}