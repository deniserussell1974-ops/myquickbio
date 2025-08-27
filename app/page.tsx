"use client";

import { useState } from 'react';
import QRCode from 'qrcode';

export default function Home() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [bio, setBio] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [bioId, setBioId] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const mockSignIn = () => {
    setIsSignedIn(true);
  };

  const mockSignOut = () => {
    setIsSignedIn(false);
    setBio('');
    setQrCode('');
    setBioId('');
  };

  const generateQRCode = async () => {
    if (!bio.trim()) {
      alert('Please enter your bio first!');
      return;
    }

    setIsGenerating(true);

    try {
      const uniqueId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      localStorage.setItem(`bio_${uniqueId}`, bio);
      const mockUrl = `${window.location.origin}/bio/${uniqueId}`;
      
      const qrCodeDataURL = await QRCode.toDataURL(mockUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });

      setQrCode(qrCodeDataURL);
      setBioId(uniqueId);
    } catch (error) {
      console.error('Error generating QR code:', error);
      alert('Error generating QR code. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadQRCode = () => {
    const link = document.createElement('a');
    link.download = `bio-qr-${bioId}.png`;
    link.href = qrCode;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetForm = () => {
    setBio('');
    setQrCode('');
    setBioId('');
  };

  if (!isSignedIn) {
    return (
      <>
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-md">
            <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
              MyQuickBio.me
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Sign in to create your personal bio and QR code
            </p>
          </div>

          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
            <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
              <div className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email address
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      defaultValue="demo@example.com"
                      className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="mt-1">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      defaultValue="password"
                      className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <button
                    onClick={mockSignIn}
                    className="flex w-full justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200"
                  >
                    Sign in
                  </button>
                </div>

                <div className="text-center">
                  <span className="text-sm text-gray-500">
                    Demo credentials are pre-filled
                  </span>
                </div>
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

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 justify-between">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">MyQuickBio.me</h1>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">Welcome back!</span>
                <button
                  onClick={mockSignOut}
                  className="rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </nav>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white shadow sm:rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              {!qrCode ? (
                <>
                  <h3 className="text-lg font-medium leading-6 text-gray-900 mb-2">
                    Create Your Bio
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Tell people about yourself and generate a QR code to share instantly
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Bio
                      </label>
                      <textarea
                        id="bio"
                        name="bio"
                        rows={6}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Write a brief bio about yourself... (e.g., your profession, interests, what makes you unique)"
                        maxLength={500}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      />
                      <p className="mt-2 text-sm text-gray-500 text-right">
                        {bio.length}/500 characters
                      </p>
                    </div>
                    
                    <div className="pt-4">
                      <button
                        onClick={generateQRCode}
                        disabled={isGenerating || !bio.trim()}
                        className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                      >
                        {isGenerating ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating...
                          </>
                        ) : (
                          'Generate QR Code'
                        )}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-medium leading-6 text-gray-900 mb-2">
                    Your QR Code is Ready!
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Anyone can scan this QR code to read your bio instantly
                  </p>
                  
                  <div className="text-center mb-6">
                    <img 
                      src={qrCode} 
                      alt="Your Bio QR Code" 
                      className="mx-auto rounded-lg shadow-md max-w-xs"
                    />
                  </div>
                  
                  <div className="flex space-x-3 mb-6">
                    <button
                      onClick={downloadQRCode}
                      className="flex-1 inline-flex justify-center items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200"
                    >
                      Download QR Code
                    </button>
                    <button
                      onClick={resetForm}
                      className="flex-1 inline-flex justify-center items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200"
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
                      <div className="ml-3 flex-1 md:flex md:justify-between">
                        <p className="text-sm text-blue-700">
                          Your bio URL: <code className="font-mono text-xs bg-blue-100 px-1 py-0.5 rounded">{window.location.origin}/bio/{bioId}</code>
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