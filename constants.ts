
import type { ImageStyleOption, ImageSizeOption } from './types';

export const STYLES: ImageStyleOption[] = [
    { value: 'Cartoon', label: 'Cartoon Style', description: 'Colorful, fun, vivid illustrations with soft outlines.' },
    { value: 'Realistic', label: 'Realistic Style', description: 'Ultra-realistic photo look, accurate lighting, real-world textures.' },
    { value: 'Drawing', label: 'Drawing Style', description: 'Hand-drawn, sketch, pencil art aesthetics.' },
    { value: 'Dramatic', label: 'Dramatic Style', description: 'Cinematic contrast, emotional depth, artistic lighting.' },
    { value: '3D Render', label: '3D Render', description: 'High-detail CGI with realistic reflections and lighting.' },
    { value: 'Fantasy Art', label: 'Fantasy Art', description: 'Imaginative, dreamlike scenes with magical effects.' },
    { value: 'Minimalist', label: 'Minimalist', description: 'Simple, elegant design with neutral tones and balanced space.' },
];

export const IMAGE_SIZES: ImageSizeOption[] = [
    { value: 'square', label: 'Square (1:1)', aspectRatio: '1:1', width: 1024, height: 1024 },
    { value: 'portrait', label: 'Portrait (3:4)', aspectRatio: '3:4', width: 1080, height: 1440 },
    { value: 'landscape', label: 'Landscape (16:9)', aspectRatio: '16:9', width: 1920, height: 1080 },
    { value: 'wide', label: 'Wide Banner (21:9)', aspectRatio: '21:9', width: 2560, height: 1080 },
    { value: 'story', label: 'Instagram Story (9:16)', aspectRatio: '9:16', width: 1080, height: 1920 },
    { value: 'custom', label: 'Custom Size', aspectRatio: 'custom' },
];
