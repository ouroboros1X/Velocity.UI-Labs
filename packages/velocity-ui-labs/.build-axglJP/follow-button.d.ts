/**
 * Spectrum UI — FollowButton
 *
 * A morphing social follow/unfollow button. Following springs the pill's
 * width to fit the new label, crossfades the solid fill into an outline, and
 * draws a check in; hovering or focusing the followed pill previews a rose
 * "Unfollow" affordance, and clicking again dips and morphs back. Works
 * controlled or uncontrolled, honors prefers-reduced-motion, and exposes its
 * state to screen readers via aria-pressed.
 *
 * Dependencies: framer-motion, lucide-react, @/lib/utils
 *
 * @example
 * <FollowButton onFollowingChange={(following) => save(following)} />
 */
import React from "react";
export interface FollowButtonProps {
    /** Controlled following state. Leave undefined for uncontrolled usage */
    following?: boolean;
    /** Initial following state when uncontrolled. Default false */
    defaultFollowing?: boolean;
    /** Fires with the next following state on every toggle */
    onFollowingChange?: (following: boolean) => void;
    /** Label of the idle call-to-action pill. Default "Follow" */
    followLabel?: string;
    /** Label shown while followed. Default "Following" */
    followingLabel?: string;
    /** Label revealed on hover or focus while followed. Default "Unfollow" */
    unfollowLabel?: string;
    /** Visual size of the button. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Disables pointer and keyboard interaction */
    disabled?: boolean;
    className?: string;
}
export declare function FollowButton({ following: followingProp, defaultFollowing, onFollowingChange, followLabel, followingLabel, unfollowLabel, size, disabled, className, }: FollowButtonProps): React.JSX.Element;
