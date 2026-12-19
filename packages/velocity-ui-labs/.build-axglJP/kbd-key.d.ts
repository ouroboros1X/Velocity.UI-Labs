/**
 * Spectrum UI — KbdKey & KbdCombo
 *
 * A semantic <kbd> element rendered as a 3D keycap that physically depresses
 * when the real key is pressed — via a global keydown listener or a pointer
 * tap. Press-down is instant (keys feel mechanical) and release springs back
 * with a tiny overshoot. KbdCombo strings caps together ("meta+k"); when
 * every key is held at once the whole combo pulses and onTrigger fires.
 * Honors prefers-reduced-motion.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <KbdKey>K</KbdKey>
 * <KbdCombo keys="meta+k" onTrigger={() => openPalette()} />
 */
import React from "react";
export interface KbdKeyProps {
    /** Cap legend, e.g. "K", "⌘" or "esc" */
    children: React.ReactNode;
    /**
     * Key to match against KeyboardEvent.key, case-insensitively. Friendly
     * names are supported: "meta"/"cmd", "ctrl", "shift", "alt"/"option",
     * "enter", "escape"/"esc", "space", "up"/"down"/"left"/"right". Derived
     * from children when it is a plain string; symbol legends like "⌘" need
     * an explicit keyName
     */
    keyName?: string;
    /** Depress the cap while the real key is held (window listener). Default true */
    listen?: boolean;
    /** Fires once per press — on a matching keydown or a pointer tap. Also wraps the cap in a button */
    onPress?: () => void;
    /** Visual size of the cap. Default "md" */
    size?: "sm" | "md";
    className?: string;
}
export interface KbdComboProps {
    /** "+"-separated keys, e.g. "meta+k" or "shift+?" */
    keys: string;
    /** Depress each cap while its real key is held. Default true */
    listen?: boolean;
    /** Fires once each time every key in the combo is held down simultaneously */
    onTrigger?: () => void;
    /** Visual size of the caps. Default "md" */
    size?: "sm" | "md";
    className?: string;
}
export declare function KbdKey({ children, keyName, listen, onPress, size, className, }: KbdKeyProps): React.JSX.Element;
export declare function KbdCombo({ keys, listen, onTrigger, size, className, }: KbdComboProps): React.JSX.Element;
