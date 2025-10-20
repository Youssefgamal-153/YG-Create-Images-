
export interface ImageStyleOption {
    value: string;
    label: string;
    description: string;
}

export interface ImageSizeOption {
    value: string;
    label: string;
    aspectRatio: string;
    width?: number;
    height?: number;
}

export interface Settings {
    prompt: string;
    style: string;
    size: string;
    customWidth: number;
    customHeight: number;
}
