
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { ICONS } from '../constants';
import LoadingSpinner from './LoadingSpinner';

interface ChatViewProps {
    messages: ChatMessage[];
    onSendMessage: (message: string) => void;
    isLoading: boolean;
}

const ChatView: React.FC<ChatViewProps> = ({ messages, onSendMessage, isLoading }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages, isLoading]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e as unknown as React.FormEvent);
        }
    };
    
    return (
        <div className="flex flex-col h-full bg-gray-900">
            <div className="flex-1 overflow-y-auto p-4 md:p-6">
                <div className="max-w-3xl mx-auto">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start space-x-4 mb-6 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                             {msg.role === 'model' && <div className="flex-shrink-0">{ICONS.model}</div>}
                             <div className={`p-4 rounded-xl max-w-xl ${
                                msg.role === 'user'
                                ? 'bg-blue-600 text-white rounded-br-none'
                                : 'bg-gray-700 text-gray-300 rounded-bl-none'
                             }`}>
                               <p className="whitespace-pre-wrap">{msg.text}</p>
                             </div>
                             {msg.role === 'user' && <div className="flex-shrink-0">{ICONS.user}</div>}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start space-x-4 mb-6">
                            <div className="flex-shrink-0">{ICONS.model}</div>
                            <div className="p-4 rounded-xl bg-gray-700">
                                <LoadingSpinner />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            <div className="p-4 md:p-6 bg-gray-900 border-t border-gray-700">
                <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex items-center bg-gray-800 rounded-lg p-2">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your message here..."
                        className="flex-1 bg-transparent text-gray-300 placeholder-gray-500 focus:outline-none resize-none p-2"
                        rows={1}
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="ml-2 p-2 rounded-full bg-blue-600 text-white disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-500 transition-colors duration-200"
                    >
                       {ICONS.send}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatView;
