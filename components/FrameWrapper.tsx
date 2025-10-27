'use client'

import React, { useEffect } from 'react'
import Head from 'next/head'

interface FrameWrapperProps {
  userA: string
  userB: string
  state: 'initial' | 'success'
}

const FrameWrapper: React.FC<FrameWrapperProps> = ({ userA, userB, state }) => {
  const appUrl = typeof window !== 'undefined' ? window.location.origin : ''
  const cleanUserA = decodeURIComponent(userA)
  const cleanUserB = decodeURIComponent(userB)

  const getImageUrl = () => {
    if (state === 'success') {
      return `https://placehold.co/600x315/22c55e/ffffff/png?text=${encodeURIComponent('✅ Friendship Verified!\\n' + cleanUserA + ' & ' + cleanUserB + ' are friends')}`
    }
    const text = `Hey ${cleanUserB},\\nare you friends with ${cleanUserA}?`
    return `https://placehold.co/600x315/4f46e5/ffffff/png?text=${encodeURIComponent(text)}`
  }

  const imageUrl = getImageUrl()
  const ogTitle = state === 'success' ? 'Friendship Verified!' : 'Verify Your Friendship!'
  const postUrl = `${appUrl}/api/frame`

  return (
    <>
      <Head>
        {/* Farcaster Frame Meta Tags */}
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content={imageUrl} />
        {state === 'initial' && (
          <>
            <meta name="fc:frame:button:1" content="Yes, we're friends!" />
            <meta name="fc:frame:post_url" content={postUrl} />
          </>
        )}
        
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content={ogTitle} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:description" content="Verify your friendship on Farcaster with cryptographic proof" />
        
        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:image" content={imageUrl} />
      </Head>

      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4 font-sans">
        <div className="w-full max-w-xl border border-gray-700 rounded-2xl p-6 bg-gray-800 shadow-xl">
          <h1 className="text-2xl font-bold mb-2 text-center text-indigo-400">Farcaster Frame Preview</h1>
          <p className="text-center text-gray-400 mb-6">This is how your frame appears in Farcaster clients.</p>
          
          <div className="aspect-w-1.91 aspect-h-1">
            <img src={imageUrl} alt="Frame preview" className="w-full rounded-lg border-2 border-gray-600"/>
          </div>
          
          {state === 'initial' && (
            <div className="mt-4 flex justify-center">
              <button className="bg-gray-200 text-gray-800 font-semibold py-2 px-6 rounded-lg">
                Yes, we're friends!
              </button>
            </div>
          )}
          
          {state === 'success' && (
            <div className="mt-6 text-center text-green-400 font-semibold">
              <p>✅ Friendship Verified!</p>
            </div>
          )}
          
          <div className="mt-8 text-center text-gray-500 text-xs p-4 bg-gray-900/50 rounded-lg">
            <p className="font-bold text-green-500 mb-2">🔒 Production Ready</p>
            <p>This frame now includes:</p>
            <ul className="mt-2 text-left space-y-1">
              <li>• Cryptographic signature verification via Neynar</li>
              <li>• Secure Redis storage for friendship records</li>
              <li>• Protection against forgery and replay attacks</li>
              <li>• Proper error handling and user feedback</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default FrameWrapper