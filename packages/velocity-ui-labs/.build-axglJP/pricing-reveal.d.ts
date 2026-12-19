export declare const REVEAL_KEYFRAMES = "\n@keyframes su-reveal { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }\n@keyframes su-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }\n@keyframes su-sheen { 0%, 62% { transform: translateX(-110%) } 100% { transform: translateX(110%) } }\n";
export declare function useReveal<T extends HTMLElement>(): {
    ref: import("react").RefObject<T | null>;
    shown: boolean;
};
export declare function revealClass(shown: boolean): "" | "[animation:su-reveal_480ms_cubic-bezier(0.23,1,0.32,1)_both] motion-reduce:animate-none";
export declare function revealDelay(shown: boolean, index: number): {
    animationDelay: string;
} | undefined;
