export type TypewriterPhase = "idle" | "typing" | "holding" | "deleting" | "waiting";
export interface UseTypewriterOptions {
    /** ms per typed character. */
    typeMs?: number;
    /** ms per deleted character. */
    deleteMs?: number;
    /** ms the finished phrase stays on screen. */
    holdMs?: number;
    /** ms of empty pause between phrases. */
    gapMs?: number;
    /** ms before the first phrase starts. */
    startDelayMs?: number;
    /** Pause the animation (e.g. while offscreen). */
    enabled?: boolean;
    /** Humanize typing speed with a little randomness. */
    jitter?: boolean;
}
export declare function usePrefersReducedMotion(): boolean;
/**
 * Cycles through `phrases`, typing each in, holding it, then deleting it.
 * Respects prefers-reduced-motion (shows the first phrase statically).
 */
export declare function useTypewriter(phrases: string[], { typeMs, deleteMs, holdMs, gapMs, startDelayMs, enabled, jitter, }?: UseTypewriterOptions): {
    text: string;
    phase: TypewriterPhase;
};
