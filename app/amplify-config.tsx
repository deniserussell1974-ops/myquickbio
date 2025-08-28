"use client";

import { Amplify } from 'aws-amplify';
import outputs from '../amplify_outputs.json';

// Configure Amplify with backend outputs
if (typeof window !== 'undefined') {
  Amplify.configure(outputs);
}

export default function AmplifyProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}