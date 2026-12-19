export declare function AudioPlayer({ src, title, onEnded }: {
    src: string;
    title?: string;
    onEnded?: () => void;
}): import("react").JSX.Element;
export declare function MicrophoneSelector({ onDeviceChange }: {
    onDeviceChange?: (id: string) => void;
}): import("react").JSX.Element;
export declare function SpeechInput({ language, onTranscript }: {
    language?: string;
    onTranscript?: (text: string) => void;
}): import("react").JSX.Element;
export declare function Waveform({ samples, progress, onSeek, label }: {
    samples: number[];
    progress?: number;
    onSeek?: (fraction: number) => void;
    label?: string;
}): import("react").JSX.Element;
export declare function WaveformDemo(): import("react").JSX.Element;
