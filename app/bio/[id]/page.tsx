"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getBio } from '../../../lib/amplify-client';

export default function BioPage() {
  const params = useParams();
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(true);
  const [scanCount, setScanCount] = useState(0);

  useEffect(() => {
    const bioId = params.id as string;
    
    // Mock data for demo pages
    const mockBios: Record<string, string> = {
      'demo123': "Hi! I'm Sarah, a graphic designer passionate about creating beautiful, functional designs. I love working with small businesses to bring their brand visions to life. When I'm not designing, you can find me hiking local trails or experimenting with new coffee brewing methods.",
      'sample456': "Hello! I'm Mike, a software developer specializing in web applications. I've been coding for over 8 years and love building tools that make people's lives easier. In my spare time, I contribute to open source projects and teach coding workshops for beginners.",
    };
    
    // Fetch bio from backend
    const fetchBio = async () => {
      try {
        // Check if it's a demo bio first
        if (mockBios[bioId]) {
          setBio(mockBios[bioId]);
          setLoading(false);
          return;
        }
        
        // Get bio from backend
        const result = await getBio(bioId);
        
        if (result.success && result.bio) {
          setBio(result.bio);
          setScanCount(result.scanCount || 0);
        } else {
          setBio('');
        }
      } catch (error) {
        console.error('Error fetching bio:', error);
        setBio('');
      } finally {
        setLoading(false);
      }
    };
    
    fetchBio();
  }, [params.id]);

  if (loading) {
    return (
      <div className="container loading">
        <div className="spinner"></div>
        <p>Loading bio...</p>
        
        <style jsx>{`
          .container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
          
          .spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #e5e7eb;
            border-top: 4px solid #2563eb;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 20px;
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          p {
            color: #6b7280;
            font-size: 1.1rem;
          }
        `}</style>
      </div>
    );
  }

  if (!bio) {
    return (
      <div className="container error">
        <h1>Bio Not Found</h1>
        <p>Sorry, this bio doesn't exist or has been removed.</p>
        <Link href="/" className="home-link">
          Create your Bio and QR Code Here
        </Link>
        
        <style jsx>{`
          .container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 20px;
          }
          
          h1 {
            font-size: 2rem;
            color: #dc2626;
            margin-bottom: 20px;
          }
          
          p {
            color: #6b7280;
            font-size: 1.1rem;
            margin-bottom: 30px;
          }
          
          .home-link {
            background: #2563eb;
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            transition: background 0.2s;
          }
          
          .home-link:hover {
            background: #1d4ed8;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="bio-card">
        <div className="header">
          <h1>Personal Bio</h1>
          <div className="scan-badge">
            📱 Scanned via QR Code
          </div>
        </div>
        
        <div className="bio-content">
          <p>{bio}</p>
        </div>
        
        <div className="footer">
          <Link href="/" className="create-link">
            Create your Bio and QR Code Here
          </Link>
          <div className="powered-by">
            Powered by <strong>MyQuickBio.me</strong>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          min-height: 100vh;
          background: #f9fafb;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        
        .bio-card {
          background: white;
          max-width: 600px;
          width: 100%;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          overflow: hidden;
          animation: fadeInUp 0.6s ease-out;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .header {
          background: #2563eb;
          color: white;
          padding: 30px;
          text-align: center;
          position: relative;
        }
        
        .header h1 {
          margin: 0;
          font-size: 1.8rem;
          font-weight: 600;
        }
        
        .scan-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(255,255,255,0.2);
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          backdrop-filter: blur(10px);
        }
        
        .bio-content {
          padding: 40px;
        }
        
        .bio-content p {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #374151;
          margin: 0;
          text-align: center;
        }
        
        .footer {
          background: #f8fafc;
          padding: 25px;
          text-align: center;
          border-top: 1px solid #e5e7eb;
        }
        
        .create-link {
          background: #059669;
          color: white;
          padding: 12px 24px;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 15px;
          transition: background 0.2s;
        }
        
        .create-link:hover {
          background: #047857;
        }
        
        .powered-by {
          font-size: 0.9rem;
          color: #6b7280;
        }
        
        @media (max-width: 768px) {
          .container {
            padding: 10px;
          }
          
          .header {
            padding: 20px;
          }
          
          .header h1 {
            font-size: 1.5rem;
          }
          
          .bio-content {
            padding: 30px 20px;
          }
          
          .bio-content p {
            font-size: 1rem;
          }
          
          .scan-badge {
            position: static;
            display: inline-block;
            margin-top: 10px;
          }
        }
      `}</style>
    </div>
  );
}