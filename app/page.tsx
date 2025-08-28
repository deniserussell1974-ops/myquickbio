"use client";

import { useState } from 'react';
import QRCode from 'qrcode';
import { createBio } from '../lib/amplify-client';

export default function Home() {
  const [bio, setBio] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [qrCodeSvg, setQrCodeSvg] = useState('');
  const [bioId, setBioId] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateQRCode = async () => {
    if (!bio.trim()) {
      alert('Please enter your bio first!');
      return;
    }

    setIsGenerating(true);

    try {
      // Create bio in backend
      const result = await createBio(bio);
      
      if (!result.success) {
        alert('Failed to save bio. Please try again.');
        setIsGenerating(false);
        return;
      }
      
      const uniqueId = result.id;
      const mockUrl = `${window.location.origin}/bio/${uniqueId}`;
      
      // Generate PNG QR code (optimized for mobile printing)
      const qrCodeDataURL = await QRCode.toDataURL(mockUrl, {
        width: 400, // Larger for better mobile printing
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        errorCorrectionLevel: 'M' // Medium error correction for better printing
      });

      // Generate SVG QR code
      const qrCodeSvgString = await QRCode.toString(mockUrl, {
        type: 'svg',
        width: 400,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        errorCorrectionLevel: 'M'
      });

      setQrCode(qrCodeDataURL);
      setQrCodeSvg(qrCodeSvgString);
      setBioId(uniqueId);
    } catch (error) {
      console.error('Error generating QR code:', error);
      alert('Error generating QR code. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadQRCode = (format: 'png' | 'svg') => {
    const link = document.createElement('a');
    
    if (format === 'png') {
      link.download = `bio-qr-${bioId}.png`;
      link.href = qrCode;
    } else {
      // Create SVG blob for download
      const blob = new Blob([qrCodeSvg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      link.download = `bio-qr-${bioId}.svg`;
      link.href = url;
    }
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    if (format === 'svg') {
      URL.revokeObjectURL(link.href);
    }
  };

  const resetForm = () => {
    setBio('');
    setQrCode('');
    setQrCodeSvg('');
    setBioId('');
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Simple header */}
        <div className="bg-white shadow">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-center">
              <h1 className="text-2xl font-bold text-gray-900">MyQuickBio.me</h1>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white shadow sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              {!qrCode ? (
                <>
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Create Your Personal Bio & QR Code
                    </h2>
                    <p className="text-gray-600">
                      Enter your bio below and get a QR code that others can scan to learn about you
                    </p>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Bio (500 characters max)
                      </label>
                      <textarea
                        id="bio"
                        name="bio"
                        rows={6}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell people about yourself... Share your story, profession, interests, or anything you'd like others to know when they scan your QR code!"
                        maxLength={500}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm resize-none"
                      />
                      <p className="mt-2 text-sm text-gray-500 text-right">
                        {bio.length}/500 characters
                      </p>
                    </div>
                    
                    <div className="flex justify-center pt-4">
                      <button
                        onClick={generateQRCode}
                        disabled={isGenerating || !bio.trim()}
                        className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                      >
                        {isGenerating ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating Your QR Code...
                          </>
                        ) : (
                          'Generate'
                        )}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Your QR Code is Ready! 📱
                    </h2>
                    <p className="text-gray-600">
                      Perfect for printing from your phone! Save and print on labels, business cards, or share digitally.
                    </p>
                  </div>
                  
                  <div className="text-center mb-8">
                    <img 
                      src={qrCode} 
                      alt="Your Bio QR Code" 
                      className="mx-auto rounded-lg shadow-lg"
                      style={{ maxWidth: '300px', width: '100%' }}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <button
                      onClick={() => downloadQRCode('png')}
                      className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200"
                    >
                      📱 Download PNG
                      <span className="ml-2 text-xs opacity-75">(Best for phones)</span>
                    </button>
                    <button
                      onClick={() => downloadQRCode('svg')}
                      className="inline-flex items-center justify-center rounded-md border border-transparent bg-green-600 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200"
                    >
                      🖨️ Download SVG
                      <span className="ml-2 text-xs opacity-75">(Best for labels)</span>
                    </button>
                  </div>

                  <div className="text-center mb-6">
                    <button
                      onClick={resetForm}
                      className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-6 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200"
                    >
                      Create Another Bio
                    </button>
                  </div>
                  
                  <div className="rounded-md bg-blue-50 p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-blue-700">
                          <strong>Share your bio:</strong> <br />
                          <code className="font-mono text-xs bg-blue-100 px-2 py-1 rounded break-all">{window.location.origin}/bio/{bioId}</code>
                        </p>
                        <p className="text-xs text-blue-600 mt-2">
                          📱 <strong>Mobile Printing Tip:</strong> PNG format works great for printing directly from your phone!
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
        }
      `}</style>
    </>
  );
}