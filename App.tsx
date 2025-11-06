
import React, { useState, useCallback } from 'react';
import { AppMode, ChatMessage } from './types';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import ImageView from './components/ImageView';
import { runChat, generateImage, resetChat } from './services/geminiService';

const App: React.FC = () => {
    const [mode, setMode] = useState<AppMode>(AppMode.Chat);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

    const handleSendMessage = useCallback(async (messageText: string) => {
        setIsLoading(true);
        setError(null);
        setMessages(prev => [...prev, { role: 'user', text: messageText }]);

        const responseText = await runChat(messageText);

        setMessages(prev => [...prev, { role: 'model', text: responseText }]);
        setIsLoading(false);
    }, []);

    const handleGenerateImage = useCallback(async (prompt: string) => {
        setIsLoading(true);
        setError(null);
        setGeneratedImageUrl(null);

        const imageUrl = await generateImage(prompt);
        if (imageUrl) {
            setGeneratedImageUrl(imageUrl);
        } else {
            setError("Failed to generate image. Please check the prompt or try again.");
        }
        setIsLoading(false);
    }, []);
    
    const handleNewChat = useCallback(() => {
        setMessages([]);
        resetChat();
        setMode(AppMode.Chat);
    }, []);


    return (
        <div className="flex h-screen font-sans">
            <div className="w-64 hidden md:block">
                <Sidebar mode={mode} setMode={setMode} onNewChat={handleNewChat} />
            </div>
            <main className="flex-1 h-full">
                {mode === AppMode.Chat ? (
                    <ChatView
                        messages={messages}
                        onSendMessage={handleSendMessage}
                        isLoading={isLoading}
                    />
                ) : (
                    <ImageView
                        onGenerateImage={handleGenerateImage}
                        imageUrl={generatedImageUrl}
                        isLoading={isLoading}
                        error={error}
                    />
                )}
            </main>
        </div>
    );
};

export default App;
