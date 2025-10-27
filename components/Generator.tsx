
import React, { useState } from 'react';

const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const ShareIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
    </svg>
);


const Generator: React.FC = () => {
    const [userA, setUserA] = useState('');
    const [userB, setUserB] = useState('');
    const [generatedUrl, setGeneratedUrl] = useState('');
    const [copied, setCopied] = useState(false);

    const handleGenerate = () => {
        if (userA.trim() && userB.trim()) {
            const baseUrl = window.location.origin + window.location.pathname.replace(/\/$/, '');
            const url = `${baseUrl}?userA=${encodeURIComponent(userA.trim())}&userB=${encodeURIComponent(userB.trim())}`;
            setGeneratedUrl(url);
            setCopied(false);
        }
    };

    const handleCopy = () => {
        if (generatedUrl) {
            navigator.clipboard.writeText(generatedUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleShare = () => {
        if (generatedUrl) {
            const text = "Let's verify our friendship on Farcaster! Click the frame to confirm.";
            const warpcastUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}&embeds[]=${encodeURIComponent(generatedUrl)}`;
            window.open(warpcastUrl, '_blank');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4 font-sans">
            <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-700">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-indigo-400">Friend Verify</h1>
                    <p className="text-gray-400 mt-2">Generate a Farcaster Frame to verify your friendship.</p>
                </div>
                
                <div className="space-y-6">
                    <div>
                        <label htmlFor="userA" className="block text-sm font-medium text-gray-300 mb-2">Your Farcaster Username</label>
                        <input
                            id="userA"
                            type="text"
                            value={userA}
                            onChange={(e) => setUserA(e.target.value)}
                            placeholder="e.g., dwr"
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="userB" className="block text-sm font-medium text-gray-300 mb-2">Your Friend's Username</label>
                        <input
                            id="userB"
                            type="text"
                            value={userB}
                            onChange={(e) => setUserB(e.target.value)}
                            placeholder="e.g., v"
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <button
                        onClick={handleGenerate}
                        disabled={!userA.trim() || !userB.trim()}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Generate Frame Link
                    </button>
                </div>

                {generatedUrl && (
                    <div className="mt-8 pt-6 border-t border-gray-700">
                        <p className="text-sm text-gray-400 mb-2">Your frame link is ready:</p>
                        <div className="bg-gray-900 rounded-lg p-3 flex items-center justify-between">
                            <code className="text-indigo-300 text-sm truncate">{generatedUrl}</code>
                            <button onClick={handleCopy} className="ml-4 p-2 text-gray-400 hover:text-white transition">
                                {copied ? <span className="text-xs text-green-400">Copied!</span> : <CopyIcon className="w-5 h-5" />}
                            </button>
                        </div>
                        <button
                            onClick={handleShare}
                            className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition duration-300"
                        >
                            <ShareIcon className="w-5 h-5" />
                            Share on Warpcast
                        </button>
                    </div>
                )}
            </div>
             <footer className="text-center mt-8 text-gray-500 text-sm">
                <p>A Farcaster Mini App built with love.</p>
            </footer>
        </div>
    );
};

export default Generator;
