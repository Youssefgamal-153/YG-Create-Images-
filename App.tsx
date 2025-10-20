
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SettingsPanel } from './components/SettingsPanel';
import { ImagePreview } from './components/ImagePreview';
import { translateTextIfNeeded, generateImage } from './services/geminiService';
import type { Settings, ImageSizeOption } from './types';
import { IMAGE_SIZES } from './constants';

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async (settings: Settings) => {
        setIsLoading(true);
        setGeneratedImage(null);
        setError(null);

        try {
            const translatedPrompt = await translateTextIfNeeded(settings.prompt);

            const sizeOption = IMAGE_SIZES.find(s => s.value === settings.size) as ImageSizeOption;
            let sizeDescription: string;

            if (settings.size === 'custom') {
                sizeDescription = `with a custom aspect ratio of ${settings.customWidth}x${settings.customHeight} pixels`;
            } else {
                sizeDescription = `with a ${sizeOption.label.toLowerCase()} aspect ratio (${sizeOption.aspectRatio})`;
            }

            const finalPrompt = `${translatedPrompt}, in a ${settings.style} style, ${sizeDescription}.`;
            
            const imageBase64 = await generateImage(finalPrompt);
            setGeneratedImage(`data:image/png;base64,${imageBase64}`);

        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 font-sans antialiased">
            <div className="relative isolate min-h-screen">
                <div className="absolute inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem]">
                    <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#374151,transparent)]"></div>
                </div>
                
                <Header />
                
                <main className="container mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1">
                            <SettingsPanel onGenerate={handleGenerate} isLoading={isLoading} />
                             {error && (
                                <div className="mt-4 bg-red-800/50 border border-red-600 text-red-200 px-4 py-3 rounded-lg" role="alert">
                                    <strong className="font-bold">Error: </strong>
                                    <span className="block sm:inline">{error}</span>
                                </div>
                            )}
                        </div>
                        <div className="lg:col-span-2">
                           <ImagePreview image={generatedImage} isLoading={isLoading} />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
