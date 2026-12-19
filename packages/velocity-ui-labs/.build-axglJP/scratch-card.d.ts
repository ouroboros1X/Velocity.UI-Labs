/**
 * Spectrum UI — ScratchCard
 *
 * A scratch-to-reveal card. An HTML5 canvas foil covers the content and is
 * erased on pointer drag, emitting dust particles while scratching. Once the
 * cleared area passes the reveal threshold, the remaining foil fades out and
 * onReveal fires exactly once.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <ScratchCard onReveal={() => {}} ariaLabel="Scratch to reveal your coupon">
 *   <CouponContent />
 * </ScratchCard>
 */
import React from "react";
import type { ReactNode } from "react";
export interface ScratchCardProps {
    /** Content hidden underneath the scratch foil */
    children: ReactNode;
    /** Fires once when the cleared area passes revealThreshold */
    onReveal?: () => void;
    /** Fires with the cleared ratio (0–1) while scratching */
    onProgress?: (progress: number) => void;
    /** Cleared ratio (0–1) that triggers the full reveal. Default 0.5 */
    revealThreshold?: number;
    /** Scratch brush diameter in pixels. Default 28 */
    brushSize?: number;
    /** Text printed on the foil surface */
    overlayLabel?: string;
    /** Foil surface color */
    overlayColor?: string;
    /** Foil label color */
    overlayLabelColor?: string;
    /** Dust particle color */
    particleColor?: string;
    /** Accessible label for the scratch surface */
    ariaLabel?: string;
    /** Announced to screen readers when the content is revealed */
    revealAnnouncement?: string;
    className?: string;
}
export declare function ScratchCard({ children, onReveal, onProgress, revealThreshold, brushSize, overlayLabel, overlayColor, overlayLabelColor, particleColor, ariaLabel, revealAnnouncement, className, }: ScratchCardProps): React.JSX.Element;
