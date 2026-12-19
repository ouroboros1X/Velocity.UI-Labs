import { type ReactNode } from "react";
export type GalleryImage = {
    src: string;
    alt: string;
    caption?: string;
};
type GalleryProps = {
    images: GalleryImage[];
    className?: string;
};
export declare function ImageComparison({ before, after, initialPosition, className }: {
    before: GalleryImage;
    after: GalleryImage;
    initialPosition?: number;
    className?: string;
}): import("react").JSX.Element;
export declare function ImageLens({ image, zoom, className }: {
    image: GalleryImage;
    zoom?: number;
    className?: string;
}): import("react").JSX.Element;
export declare function ImageSlider({ images, className, onIndexChange }: {
    onIndexChange?: (index: number) => void;
} & GalleryProps): import("react").JSX.Element;
export declare function ImageBadge({ images, className }: GalleryProps): import("react").JSX.Element;
export declare function ExpandingGallery({ images, className }: GalleryProps): import("react").JSX.Element;
export declare function FocusGallery({ images, className }: GalleryProps): import("react").JSX.Element;
export declare function ChromaticImage({ image, strength, className }: {
    image: GalleryImage;
    strength?: number;
    className?: string;
}): import("react").JSX.Element;
export declare function DirectionalImage({ image, children, className }: {
    image: GalleryImage;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function ImageMarquee({ images, className, duration }: GalleryProps & {
    duration?: number;
}): import("react").JSX.Element;
export declare function ParallaxGallery({ images, className, depth }: GalleryProps & {
    depth?: number;
}): import("react").JSX.Element;
export declare function ParallaxHero({ images, children, className }: GalleryProps & {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function FloatingHeroImages({ images, children, className }: GalleryProps & {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function ImageRevealLoader({ image, progress, className }: {
    image: GalleryImage;
    progress: number;
    className?: string;
}): import("react").JSX.Element;
export declare function ImageRevealDemo({ image }: {
    image: GalleryImage;
}): import("react").JSX.Element;
export {};
