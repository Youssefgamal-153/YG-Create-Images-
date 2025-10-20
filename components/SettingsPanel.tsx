import React, { useState } from 'react';
import type { Settings } from '../types';
import { STYLES, IMAGE_SIZES } from '../constants';

interface SettingsPanelProps {
    onGenerate: (settings: Settings) => void;
    isLoading: boolean;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ onGenerate, isLoading }) => {
    const [prompt, setPrompt] = useState<string>('');
    const [style, setStyle] = useState<string>(STYLES[0].value);
    const [size, setSize] = useState<string>(IMAGE_SIZES[0].value);
    const [customWidth, setCustomWidth] = useState<number>(1024);
    const [customHeight, setCustomHeight] = useState<number>(1024);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) {
            alert('Please enter a prompt.');
            return;
        }
        onGenerate({ prompt, style, size, customWidth, customHeight });
    };
    
    const baseInputClasses = "w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200";

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 space-y-6">
            <h2 className="text-2xl font-bold text-white">Create Your Image</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">📝 Prompt</label>
                    <textarea
                        id="prompt"
                        rows={5}
                        className={`${baseInputClasses} placeholder-gray-500`}
                        placeholder="e.g., A futuristic city skyline at dusk, neon lights reflecting on wet streets..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="style" className="block text-sm font-medium text-gray-300 mb-2">🎨 Style</label>
                    <select
                        id="style"
                        className={baseInputClasses}
                        value={style}
                        onChange={(e) => setStyle(e.target.value)}
                    >
                        {STYLES.map(s => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="size" className="block text-sm font-medium text-gray-300 mb-2">📐 Size</label>
                    <select
                        id="size"
                        className={baseInputClasses}
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                    >
                        {IMAGE_SIZES.map(s => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                    </select>
                </div>

                {size === 'custom' && (
                    <div className="grid grid-cols-2 gap-4 animate-fade-in-up" style={{ animationDuration: '0.3s' }}>
                        <div>
                             <label htmlFor="width" className="block text-sm font-medium text-gray-300 mb-2">Width (px)</label>
                             <input 
                                type="number"
                                id="width"
                                className={baseInputClasses}
                                value={customWidth}
                                onChange={(e) => setCustomWidth(parseInt(e.target.value, 10))}
                                min="512"
                                max="2048"
                             />
                        </div>
                         <div>
                             <label htmlFor="height" className="block text-sm font-medium text-gray-300 mb-2">Height (px)</label>
                             <input 
                                type="number"
                                id="height"
                                className={baseInputClasses}
                                value={customHeight}
                                onChange={(e) => setCustomHeight(parseInt(e.target.value, 10))}
                                min="512"
                                max="2048"
                             />
                        </div>
                    </div>
                )}
                
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center items-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-300 disabled:bg-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating...
                        </>
                    ) : 'Generate Image'}
                </button>
            </form>
        </div>
    );
};