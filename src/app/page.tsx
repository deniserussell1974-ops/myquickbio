"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to bio generator on homepage load
    router.push('/bio-generator');
  }, [router]);

  return null; // Or you could show a loading spinner here
}