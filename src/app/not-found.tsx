"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <div className="content">
        <h1>404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <Link href="/" className="home-link">
          Back to Home
        </Link>
      </div>
      
      <style jsx>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          padding: 20px;
        }
        
        .content {
          background: white;
          padding: 60px 40px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          max-width: 500px;
          width: 100%;
        }
        
        h1 {
          font-size: 2.5rem;
          color: #dc2626;
          margin-bottom: 20px;
          font-weight: 700;
        }
        
        p {
          color: #6b7280;
          font-size: 1.2rem;
          margin-bottom: 40px;
          line-height: 1.6;
        }
        
        .home-link {
          background: #2563eb;
          color: white;
          padding: 16px 32px;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.1rem;
          display: inline-block;
          transition: background 0.2s;
        }
        
        .home-link:hover {
          background: #1d4ed8;
        }
        
        @media (max-width: 768px) {
          .content {
            padding: 40px 20px;
          }
          
          h1 {
            font-size: 2rem;
          }
          
          p {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}