import { type ReactNode } from "react";
type Choice = {
    label: string;
    options: string[];
    onChange?: (value: string) => void;
};
type Group = {
    label: string;
    options: string[];
    onChange?: (values: string[]) => void;
};
type Color = {
    label: string;
    initial?: string;
    onChange?: (value: string) => void;
};
export declare function CheckboxTiles({ label, options, onChange }: Group): import("react").JSX.Element;
export declare function ChoiceListBox({ label, options, onChange }: Choice): import("react").JSX.Element;
export declare function SearchableList({ label, options, onChange }: Group): import("react").JSX.Element;
export declare function ChoiceQuestion({ label, options, onChange }: Choice): import("react").JSX.Element;
export declare function RemovableTags({ label, options, onChange }: Group): import("react").JSX.Element;
export declare function TimeInput({ label, initial, onChange }: {
    label: string;
    initial?: string;
    onChange?: (time: string) => void;
}): import("react").JSX.Element;
export declare function ColorArea({ label, hue, onChange }: {
    label: string;
    hue?: number;
    onChange?: (saturation: number, brightness: number) => void;
}): import("react").JSX.Element;
export declare function HexColorField({ label, initial, onChange }: Color): import("react").JSX.Element;
export declare function HueSlider({ label, initial, onChange }: {
    label: string;
    initial?: number;
    onChange?: (hue: number) => void;
}): import("react").JSX.Element;
export declare function SwatchPicker({ label, options, onChange }: Choice): import("react").JSX.Element;
export declare function EmojiSearch({ entries, onChange }: {
    entries: {
        symbol: string;
        name: string;
    }[];
    onChange?: (symbol: string) => void;
}): import("react").JSX.Element;
export declare function ConsentForm({ onSubmit, consent }: {
    onSubmit: (email: string) => void;
    consent: string;
}): import("react").JSX.Element;
export declare function FileDropZone({ label, onChange, multiple }: {
    label: string;
    onChange?: (files: File[]) => void;
    multiple?: boolean;
}): import("react").JSX.Element;
export declare function UploadQueue({ upload }: {
    upload: (files: File[]) => Promise<void>;
}): import("react").JSX.Element;
export declare function TextToolbar({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function MarkdownPreview({ text }: {
    text: string;
}): import("react").JSX.Element;
export declare function MarkdownEditor({ initial, onChange }: {
    initial?: string;
    onChange?: (text: string) => void;
}): import("react").JSX.Element;
export declare function ProgressSteps({ steps, onChange }: {
    steps: string[];
    onChange?: (index: number) => void;
}): import("react").JSX.Element;
export declare function ExternalLink({ href, children }: {
    href: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function SectionNavigator({ links }: {
    links: {
        id: string;
        title: string;
    }[];
}): import("react").JSX.Element;
export declare function CompactNavbar({ brand, links }: {
    brand: string;
    links: {
        href: string;
        label: string;
    }[];
}): import("react").JSX.Element;
export declare function ReleaseTimeline({ events }: {
    events: {
        date: string;
        title: string;
        note: string;
    }[];
}): import("react").JSX.Element;
export declare function NeighborhoodMap({ points }: {
    points: {
        x: number;
        y: number;
        name: string;
        detail: string;
    }[];
}): import("react").JSX.Element;
export declare function TextSpecimen({ title, lead, children }: {
    title: string;
    lead?: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function CopyableCode({ code, filename }: {
    code: string;
    filename: string;
}): import("react").JSX.Element;
export declare function CodeTabs({ files }: {
    files: {
        name: string;
        code: string;
    }[];
}): import("react").JSX.Element;
export {};
