import React, { useState, useEffect } from 'react';

interface UrlInputModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLoadUrl: (url: string) => void;
}

export const UrlInputModal: React.FC<UrlInputModalProps> = ({ isOpen, onClose, onLoadUrl }) => {
    const [url, setUrl] = useState('');

    useEffect(() => {
        if (isOpen) {
            setUrl(''); // Reset URL on open
        }
    }, [isOpen]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }
    
    const handleSubmit = () => {
        if(url.trim()){
            onLoadUrl(url.trim());
        }
    };
    
    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 transition-opacity"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-gray-800 rounded-lg p-8 shadow-2xl w-full max-w-lg relative"
                onClick={e => e.stopPropagation()}
            >
                <h2 className="text-2xl font-bold mb-4 text-white">Load Video from URL</h2>
                <p className="text-gray-400 mb-6">Enter a direct video URL to load it into the player.</p>
                
                <div className="space-y-4">
                    <input 
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="https://example.com/video.mp4"
                        className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        autoFocus
                    />
                    <button
                        onClick={handleSubmit}
                        disabled={!url.trim()}
                        className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-lg font-semibold transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        Load from URL
                    </button>
                </div>

                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                    aria-label="Close"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    );
};