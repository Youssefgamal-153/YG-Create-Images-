import React from 'react';
import { Spinner } from './Spinner';

interface ImagePreviewProps {
    image: string | null;
    isLoading: boolean;
}

const DownloadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);


export const ImagePreview: React.FC<ImagePreviewProps> = ({ image, isLoading }) => {
    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 h-full flex flex-col justify-center items-center aspect-square lg:aspect-auto">
            {isLoading ? (
                <div className="text-center">
                    <Spinner />
                    <p className="text-gray-400 mt-4 animate-pulse">Creating magic, please wait...</p>
                </div>
            ) : image ? (
                <div className="w-full h-full flex flex-col animate-fade-in-up">
                  <div className="flex-grow w-full relative">
                      <img src={image} alt="Generated" className="object-contain w-full h-full rounded-lg shadow-2xl" />
                  </div>
                  <a
                    href={image}
                    download="yg-generated-image.png"
                    className="mt-6 w-full max-w-xs mx-auto flex justify-center items-center bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition duration-300"
                  >
                    <DownloadIcon />
                    Download Image
                  </a>
                </div>
            ) : (
                <div className="text-center text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-24 w-24 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <h3 className="mt-2 text-xl font-medium">Image Preview</h3>
                    <p className="mt-1 text-sm">Your generated image will appear here.</p>
                </div>
            )}
        </div>
    );
};