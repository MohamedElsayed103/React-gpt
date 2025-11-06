
import React, { useState } from 'react';
import { ICONS } from '../constants';

interface ImageViewProps {
    onGenerateImage: (prompt: string) => void;
    imageUrl: string | null;
    isLoading: boolean;
    error: string | null;
}

const ImageView: React.FC<ImageViewProps> = ({ onGenerateImage, imageUrl, isLoading, error }) => {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (prompt.trim() && !isLoading) {
            onGenerateImage(prompt.trim());
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-900 p-4 md:p-6">
            <div className="max-w-3xl mx-auto w-full">
                <h2 className="text-2xl font-bold text-white mb-4">Image Generation</h2>
                <p className="text-gray-400 mb-6">Describe the image you want to create. Be as specific as you can for the best results.</p>
                
                <form onSubmit={handleSubmit} className="flex items-center bg-gray-800 rounded-lg p-2 mb-8">
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., A majestic lion wearing a crown, cinematic lighting"
                        className="flex-1 bg-transparent text-gray-300 placeholder-gray-500 focus:outline-none p-2"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                        className="ml-2 px-4 py-2 rounded-lg bg-blue-600 text-white disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-500 transition-colors duration-200"
                    >
                        {isLoading ? 'Generating...' : 'Generate'}
                    </button>
                </form>

                <div className="w-full aspect-square bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
                    {isLoading && (
                         <div className="flex flex-col items-center text-gray-400">
                             <div className="w-12 h-12 border-4 border-t-blue-500 border-gray-600 rounded-full animate-spin mb-4"></div>
                             <p>Creating your masterpiece...</p>
                         </div>
                    )}
                    {error && !isLoading && (
                        <p className="text-red-400 text-center px-4">{error}</p>
                    )}
                    {!isLoading && !error && imageUrl && (
                        <img src={imageUrl} alt={prompt} className="w-full h-full object-contain rounded-lg" />
                    )}
                    {!isLoading && !error && !imageUrl && (
                        <div className="text-center text-gray-500">
                            {ICONS.image}
                            <p className="mt-2">Your generated image will appear here</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageView;
