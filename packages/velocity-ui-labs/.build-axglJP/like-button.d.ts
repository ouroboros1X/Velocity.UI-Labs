/**
 * Spectrum UI — LikeButton
 *
 * A heart like-button micro-interaction. Liking pops the heart with a spring
 * scale, fires a ring pulse plus a radial particle burst, and rolls the count
 * up like an odometer; unliking rolls it back down. Works controlled or
 * uncontrolled, honors prefers-reduced-motion, and exposes its state to
 * screen readers via aria-pressed.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <LikeButton count={128} onLikedChange={(liked) => save(liked)} />
 */
import React from "react";
export interface LikeButtonProps {
    /** Controlled liked state. Leave undefined for uncontrolled usage */
    liked?: boolean;
    /** Initial liked state when uncontrolled. Default false */
    defaultLiked?: boolean;
    /** Fires with the next liked state on every toggle */
    onLikedChange?: (liked: boolean) => void;
    /** Like total excluding the current user; +1 is shown while liked */
    count?: number;
    /** Hide the rolling counter even when count is provided. Default true */
    showCount?: boolean;
    /** Visual size of the button. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Colors cycled across the burst particles */
    particleColors?: string[];
    /** Disables pointer and keyboard interaction */
    disabled?: boolean;
    /** Accessible name of the action. Default "Like" */
    label?: string;
    className?: string;
}
export declare function LikeButton({ liked: likedProp, defaultLiked, onLikedChange, count, showCount, size, particleColors, disabled, label, className, }: LikeButtonProps): React.JSX.Element;
