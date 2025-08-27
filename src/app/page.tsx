"use client";

import { useState } from 'react';
import QRCode from 'qrcode';

export default function MyQuickBio() {
  const [bio, setBio] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [bioUrl, setBioUrl] = useState('');
  const [isGenerated, setIsGenerated] = useState(false);

  const generateQRCode = async () => {
    if (!bio.trim()) return;

    // Mock unique URL (in real app, this would come from backend)
    const uniqueId = Math.random().toString(36).substring(2, 15);
    const mockUrl = `${window.location.origin}/bio/${uniqueId}`;
    
    try {
      // Generate QR code
      const qrCodeDataURL = await QRCode.toDataURL(mockUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      
      setQrCode(qrCodeDataURL);
      setBioUrl(mockUrl);
      setIsGenerated(true);
      
      // Store in localStorage for mock persistence
      localStorage.setItem(`bio_${uniqueId}`, bio);
      
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  const downloadQR = (format: 'png' | 'svg') => {
    if (format === 'png' && qrCode) {
      const link = document.createElement('a');
      link.download = 'my-bio-qr-code.png';
      link.href = qrCode;
      link.click();
    } else if (format === 'svg') {
      // For SVG, we'd generate it differently in production
      alert('SVG download would be implemented with proper QR generation library');
    }
  };

  const reset = () => {
    setBio('');
    setQrCode('');
    setBioUrl('');
    setIsGenerated(false);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>MyQuickBio.me</h1>
        <p>Create your personal bio and get a QR code for easy sharing</p>
      </header>

      {!isGenerated ? (
        <div className="bio-form">
          <h2>Enter Your Bio</h2>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell people about yourself... Share your story, interests, profession, or anything you'd like others to know!"
            maxLength={500}
            className="bio-input"
          />
          <div className="char-count">
            {bio.length}/500 characters
          </div>
          <button 
            onClick={generateQRCode}
            disabled={!bio.trim()}
            className="generate-btn"
          >
            Generate QR Code
          </button>
        </div>
      ) : (
        <div className="result">
          <h2>Your QR Code is Ready!</h2>
          
          <div className="qr-section">
            <div className="qr-code">
              <img src={qrCode} alt="Your Bio QR Code" />
            </div>
            
            <div className="qr-info">
              <p><strong>Your bio page:</strong></p>
              <div className="url">{bioUrl}</div>
              
              <p><strong>Preview:</strong></p>
              <div className="bio-preview">
                "{bio.substring(0, 100)}{bio.length > 100 ? '...' : ''}"
              </div>
              
              <div className="download-buttons">
                <button onClick={() => downloadQR('png')} className="download-btn">
                  📱 Download PNG
                </button>
                <button onClick={() => downloadQR('svg')} className="download-btn">
                  📄 Download SVG
                </button>
              </div>
            </div>
          </div>
          
          <div className="tip">
            💡 <strong>Perfect for printing!</strong> Download your QR code and print it on labels, business cards, or flyers. People can scan it with their phone to view your bio instantly.
          </div>
          
          <button onClick={reset} className="reset-btn">
            Create Another Bio
          </button>
        </div>
      )}

      <style jsx>{`
        .container {
          min-height: 100vh;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .header {
          text-align: center;
          margin-bottom: 40px;
        }

        .header h1 {
          font-size: 2.5rem;
          color: #2563eb;
          margin-bottom: 10px;
        }

        .header p {
          font-size: 1.1rem;
          color: #6b7280;
        }

        .bio-form {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          margin-bottom: 20px;
        }

        .bio-form h2 {
          margin-bottom: 20px;
          color: #374151;
        }

        .bio-input {
          width: 100%;
          min-height: 120px;
          padding: 15px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          font-size: 16px;
          font-family: inherit;
          resize: vertical;
          margin-bottom: 10px;
        }

        .bio-input:focus {
          outline: none;
          border-color: #2563eb;
        }

        .char-count {
          text-align: right;
          font-size: 0.9rem;
          color: #6b7280;
          margin-bottom: 20px;
        }

        .generate-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .generate-btn:hover:not(:disabled) {
          background: #1d4ed8;
        }

        .generate-btn:disabled {
          background: #9ca3af;
          cursor: not-allowed;
        }

        .result {
          text-align: center;
        }

        .result h2 {
          color: #059669;
          margin-bottom: 30px;
        }

        .qr-section {
          display: flex;
          gap: 30px;
          align-items: flex-start;
          margin-bottom: 30px;
        }

        .qr-code {
          flex: 0 0 300px;
        }

        .qr-code img {
          width: 100%;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }

        .qr-info {
          flex: 1;
          text-align: left;
        }

        .url {
          background: #f3f4f6;
          padding: 10px;
          border-radius: 6px;
          font-family: monospace;
          word-break: break-all;
          margin-bottom: 20px;
        }

        .bio-preview {
          background: #f8fafc;
          padding: 15px;
          border-radius: 6px;
          font-style: italic;
          color: #4b5563;
          margin-bottom: 20px;
        }

        .download-buttons {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .download-btn {
          background: #059669;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
        }

        .download-btn:hover {
          background: #047857;
        }

        .tip {
          background: #fef3c7;
          padding: 15px;
          border-radius: 8px;
          color: #92400e;
          margin-bottom: 20px;
        }

        .reset-btn {
          background: #6b7280;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
        }

        .reset-btn:hover {
          background: #4b5563;
        }

        @media (max-width: 768px) {
          .container {
            padding: 10px;
          }
          
          .header h1 {
            font-size: 2rem;
          }
          
          .qr-section {
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }
          
          .qr-info {
            text-align: center;
          }
          
          .bio-form {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}