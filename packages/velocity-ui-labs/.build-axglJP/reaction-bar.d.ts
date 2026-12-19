/**
 * Spectrum UI — ReactionBar
 *
 * A Slack-style emoji reaction row. Chips toggle your reaction with a quick
 * emoji pop and a direction-aware rolling count; hovering a chip springs the
 * emoji up, and a "+" button opens a popover strip — scaling out of its
 * trigger — where emojis stagger in left-to-right so new reactions can be
 * added. Escape or an outside click closes the picker and returns focus to
 * the trigger. Works controlled or uncontrolled, honors
 * prefers-reduced-motion, and exposes chip state via aria-pressed.
 *
 * Dependencies: framer-motion, lucide-react, @/lib/utils
 *
 * @example
 * <ReactionBar
 *   defaultReactions={[{ emoji: "👍", count: 3 }]}
 *   onReactionsChange={(reactions) => save(reactions)}
 * />
 */
import React from "react";
export interface Reaction {
    /** The emoji character rendered on the chip */
    emoji: string;
    /** Total number of reactions for this emoji, including yours */
    count: number;
    /** Whether the current user has reacted with this emoji */
    reacted?: boolean;
}
export interface ReactionBarProps {
    /** Controlled reactions. Leave undefined for uncontrolled usage */
    reactions?: Reaction[];
    /** Initial reactions when uncontrolled. Default [] */
    defaultReactions?: Reaction[];
    /** Fires with the next reactions array on every change */
    onReactionsChange?: (reactions: Reaction[]) => void;
    /** Emojis offered in the add popover */
    availableEmojis?: string[];
    /** Show the "+" add-reaction button. Default true */
    addable?: boolean;
    /** Visual size of the chips. Default "md" */
    size?: "sm" | "md";
    className?: string;
}
export declare function ReactionBar({ reactions: reactionsProp, defaultReactions, onReactionsChange, availableEmojis, addable, size, className, }: ReactionBarProps): React.JSX.Element;
