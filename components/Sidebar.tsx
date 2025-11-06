
import React from 'react';
import { AppMode } from '../types';
import { APP_TITLE, ICONS } from '../constants';

interface SidebarProps {
    mode: AppMode;
    setMode: (mode: AppMode) => void;
    onNewChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mode, setMode, onNewChat }) => {
    const navItemClasses = (itemMode: AppMode) =>
        `flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
            mode === itemMode
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700'
        }`;

    return (
        <div className="flex flex-col h-full w-full bg-gray-800 p-4 border-r border-gray-700">
            <h1 className="text-2xl font-bold text-white mb-8">{APP_TITLE}</h1>

            <button
                onClick={onNewChat}
                className="w-full text-left mb-6 px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
                + New Chat
            </button>
            
            <nav className="flex flex-col space-y-2">
                <button
                    onClick={() => setMode(AppMode.Chat)}
                    className={navItemClasses(AppMode.Chat)}
                >
                    {ICONS.chat}
                    <span className="ml-3">Chat</span>
                </button>
                <button
                    onClick={() => setMode(AppMode.Image)}
                    className={navItemClasses(AppMode.Image)}
                >
                    {ICONS.image}
                    <span className="ml-3">Image Generation</span>
                </button>
            </nav>
        </div>
    );
};

export default Sidebar;
