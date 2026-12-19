/**
 * Spectrum UI — SwipeToDelete
 *
 * A swipeable list-item wrapper that reveals a delete action, iOS style. Drag
 * the row left to uncover a rose action zone; the trash icon pops the moment
 * the drag passes the commit threshold, and releasing past it (or flinging)
 * snaps the row fully open, collapses the item and fires onDelete. Pointer
 * users get a preview instead of an overlaid button: hovering or focusing the
 * row nudges it left so part of the zone shows, and the zone itself is the
 * delete button. Delete/Backspace on the focused row also commits, and
 * reduced motion keeps the drag but collapses instantly.
 *
 * Dependencies: framer-motion, lucide-react, @/lib/utils
 *
 * @example
 * <SwipeToDelete label="email from Ava" onDelete={() => removeEmail(id)}>
 *   <EmailRow />
 * </SwipeToDelete>
 */
import React from 'react';
import type { ReactNode } from 'react';
export interface SwipeToDeleteProps {
    /** Fires once the collapse animation finishes; remove the item here */
    onDelete: () => void;
    /** Row content rendered on the draggable surface */
    children: ReactNode;
    /** Accessible name of the row; also used for the delete button label. Default "item" */
    label?: string;
    /** Width in pixels of the revealed delete zone. Default 96 */
    actionWidth?: number;
    /** Fraction of actionWidth the drag must pass to commit. Default 0.6 */
    threshold?: number;
    /** Nudge the row on hover/focus to preview the delete zone (pointer devices). Default true */
    revealOnHover?: boolean;
    /** How far in pixels the row nudges left for the hover preview. Default 56 */
    hoverPeek?: number;
    /** Disables dragging, the delete zone and keyboard deletion */
    disabled?: boolean;
    /** Additional classes merged with the default wrapper styles */
    className?: string;
}
export declare function SwipeToDelete({ onDelete, children, label, actionWidth, threshold, revealOnHover, hoverPeek, disabled, className, }: SwipeToDeleteProps): React.JSX.Element;
