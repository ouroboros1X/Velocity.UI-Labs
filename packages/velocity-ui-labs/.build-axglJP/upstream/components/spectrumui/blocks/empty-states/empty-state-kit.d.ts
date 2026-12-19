/**
 * Everything the empty-state blocks share: the Iconly glyph set, the medallion
 * the glyph sits in, the text anatomy, the action buttons and the small parts
 * that make an empty panel read as part of a product rather than a poster.
 *
 * It ships as a second file inside every block's registry item, so
 * `npx shadcn add @spectrumui/inbox-empty` still writes one working block.
 *
 * Two decisions worth knowing before you edit it:
 *
 *   - The icons are Iconly **Bold** — filled, single-path, `currentColor`.
 *     An empty state has one picture and a lot of white around it, so the glyph
 *     is doing the work a 13px outline arrow could not.
 *   - Nothing loops. Entrances run once when the panel mounts; everything else
 *     is a response to a pointer, a key or a state change. An empty screen that
 *     breathes at you forever is a screen you learn to ignore.
 */
import * as React from 'react';
import { type Transition, type Variants } from 'motion/react';
import { Button } from "../../../ui/button.js";
export declare const SPRING_TACTILE: Transition;
export declare const SPRING_FLUID: Transition;
export declare const SPRING_ENTRANCE: Transition;
export declare const SPRING_SNAPPY: Transition;
/**
 * Entrances fire when the panel reaches the viewport, not when the page mounts.
 * On a page of twenty-five specimens that is the difference between twenty-four
 * animations the reader never sees and twenty-five that greet them. `once`
 * because a state that re-animates every time you scroll past it is a tic.
 */
export declare const VIEWPORT: {
    readonly once: true;
    readonly amount: 0.3;
};
/**
 * The built-in `easeOut` and `easeInOut` are too soft to read as deliberate.
 * These are the stronger variants everything duration-based in this file uses.
 */
export declare const EASE_OUT: readonly [0.23, 1, 0.32, 1];
export declare const EASE_IN_OUT: readonly [0.77, 0, 0.175, 1];
/**
 * Inter, with the tracking it actually wants.
 *
 * The family is named through a variable first so a project that already loads
 * Inter (this one does, as `--font-inter`) gets its own optimised face, and a
 * project that does not still resolves to Inter or the system UI font rather
 * than to nothing. Tracking is set per size in `em` so it scales with the text:
 * Inter is drawn loose for small sizes and wants a touch of negative tracking
 * everywhere above a caption.
 */
export declare const EMPTY_FONT = "[font-family:var(--font-inter),Inter,system-ui,sans-serif] antialiased [font-feature-settings:\"cv05\",\"ss01\"]";
type IconProps = React.SVGProps<SVGSVGElement>;
export declare function IconActivity(props: IconProps): React.JSX.Element;
export declare function IconAddUser(props: IconProps): React.JSX.Element;
export declare function IconArrowRight(props: IconProps): React.JSX.Element;
export declare function IconBag(props: IconProps): React.JSX.Element;
export declare function IconBookmark(props: IconProps): React.JSX.Element;
export declare function IconBuy(props: IconProps): React.JSX.Element;
export declare function IconCalendar(props: IconProps): React.JSX.Element;
export declare function IconCategory(props: IconProps): React.JSX.Element;
export declare function IconChart(props: IconProps): React.JSX.Element;
export declare function IconChat(props: IconProps): React.JSX.Element;
export declare function IconClose(props: IconProps): React.JSX.Element;
export declare function IconCloseSquare(props: IconProps): React.JSX.Element;
export declare function IconCopy(props: IconProps): React.JSX.Element;
export declare function IconDanger(props: IconProps): React.JSX.Element;
export declare function IconDelete(props: IconProps): React.JSX.Element;
export declare function IconDiscovery(props: IconProps): React.JSX.Element;
export declare function IconDocument(props: IconProps): React.JSX.Element;
export declare function IconFilter(props: IconProps): React.JSX.Element;
export declare function IconFolder(props: IconProps): React.JSX.Element;
export declare function IconGraph(props: IconProps): React.JSX.Element;
export declare function IconHide(props: IconProps): React.JSX.Element;
export declare function IconInfoCircle(props: IconProps): React.JSX.Element;
export declare function IconLock(props: IconProps): React.JSX.Element;
export declare function IconMessage(props: IconProps): React.JSX.Element;
export declare function IconNotification(props: IconProps): React.JSX.Element;
export declare function IconPassword(props: IconProps): React.JSX.Element;
export declare function IconPlus(props: IconProps): React.JSX.Element;
export declare function IconSearch(props: IconProps): React.JSX.Element;
export declare function IconSend(props: IconProps): React.JSX.Element;
export declare function IconSetting(props: IconProps): React.JSX.Element;
export declare function IconShieldDone(props: IconProps): React.JSX.Element;
export declare function IconShow(props: IconProps): React.JSX.Element;
export declare function IconStar(props: IconProps): React.JSX.Element;
export declare function IconSwap(props: IconProps): React.JSX.Element;
export declare function IconTickSquare(props: IconProps): React.JSX.Element;
export declare function IconTimeCircle(props: IconProps): React.JSX.Element;
export declare function IconUnlock(props: IconProps): React.JSX.Element;
export declare function IconUpload(props: IconProps): React.JSX.Element;
export declare function IconUsers(props: IconProps): React.JSX.Element;
export type EmptyTone = 'neutral' | 'positive' | 'caution' | 'critical';
/**
 * One stagger for the whole set, and a reduced-motion branch that keeps the
 * order but drops the travel — the sequence still reads, nothing slides.
 */
export declare function useReveal(): {
    stack: Variants;
    item: Variants;
    reduced: boolean | null;
};
/**
 * Re-seeds a piece of local state when a prop changes.
 *
 * These blocks all keep some state of their own — a request that was sent, a
 * filter that was dropped, rows that were added — and all of them are driven by
 * a `variant` prop on the specimen page. Resetting that state in an effect
 * costs a second render with the stale value painted in between; comparing the
 * key during render is React's own answer and settles before paint.
 */
export declare function usePropState<T>(seed: T, key: unknown): [T, React.Dispatch<React.SetStateAction<T>>];
/**
 * The thing behind the glyph.
 *
 * Every block in this category gets its own, because twenty-five panels sharing
 * one ambient animation is twenty-five panels that look like one panel. Each
 * backdrop is a different idea about the emptiness in front of it: a search
 * ripples outward, a trash can drips away, an offline panel breaks into shards,
 * a webhook waits on the one loop in the set.
 *
 * Rules all of them keep:
 *   - They play once, when the medallion reaches the viewport, and then stop.
 *     `pulse` is the exception and says so — a listening indicator is a loading
 *     indicator, not decoration.
 *   - They are `aria-hidden` and `pointer-events-none`. Nothing here is content.
 *   - Under reduced motion they resolve instantly to their finished state, so
 *     the composition is identical and only the travel is gone.
 *   - They are monochrome and low contrast. If a backdrop competes with the
 *     glyph in front of it, it is wrong.
 */
export type MedallionBackdrop = 'none' | 'rings' | 'halo' | 'grid' | 'cells' | 'scan' | 'orbit' | 'bars' | 'rays' | 'stack' | 'ripple' | 'beam' | 'chime' | 'comet' | 'sparks' | 'dashes' | 'crosshair' | 'wave' | 'shards' | 'trail' | 'corners' | 'drip' | 'contour' | 'sieve' | 'spotlight' | 'pulse';
interface BackdropProps {
    kind: MedallionBackdrop;
}
/**
 * One IntersectionObserver per medallion, not one per moving part: the backdrop
 * flips a single phase and every child animates off the same variant.
 */
export declare function MedallionBackdropLayer({ kind }: BackdropProps): React.JSX.Element;
export interface EmptyMedallionProps {
    /** An Iconly Bold glyph from this file. Sized by the medallion, not by you. */
    icon: React.ReactNode;
    tone?: EmptyTone;
    size?: 'sm' | 'md' | 'lg';
    /**
     * What happens behind the tile. Each block in this category picks a different
     * one; `none` is right whenever the panel already has a background of its own
     * — ghost table rows, chart gridlines, a blurred preview — because a second
     * ambient animation on top of those is noise.
     */
    backdrop?: MedallionBackdrop;
    /** Sits on the tile's lower-right corner: a badge, a count, a second glyph. */
    badge?: React.ReactNode;
    className?: string;
}
/**
 * The glyph, raised off the page: a backdrop that plays once behind it, and a
 * tile that arrives blurred and resolves — which reads as focus rather than as
 * movement.
 */
export declare function EmptyMedallion({ icon, tone, size, backdrop, badge, className, }: EmptyMedallionProps): React.JSX.Element;
export interface EmptyStateProps {
    icon?: React.ReactNode;
    tone?: EmptyTone;
    medallionSize?: 'sm' | 'md' | 'lg';
    /** The block's own backdrop. See EmptyMedallionProps. */
    backdrop?: MedallionBackdrop;
    badge?: React.ReactNode;
    eyebrow?: string;
    title: string;
    description?: React.ReactNode;
    /** Anything between the copy and the actions: chips, a field, a preview. */
    children?: React.ReactNode;
    actions?: React.ReactNode;
    /** The quiet line under the actions — a shortcut, a doc link, a limit. */
    footnote?: React.ReactNode;
    align?: 'center' | 'start';
    className?: string;
}
/**
 * Title, one line of copy, then the way out. The order never changes, because
 * the reader's question never changes: what is this, why is it empty, what now.
 */
export declare function EmptyState({ icon, tone, medallionSize, backdrop, badge, eyebrow, title, description, children, actions, footnote, align, className, }: EmptyStateProps): React.JSX.Element;
export interface EmptyActionProps extends Omit<React.ComponentProps<typeof Button>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onDragEnter' | 'onDragExit' | 'onDragLeave' | 'onDragOver' | 'onDrop' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration'> {
    emphasis?: 'primary' | 'secondary' | 'quiet';
    /** Leading glyph. Sized to 15px so it sits on the label's cap height. */
    icon?: React.ReactNode;
    /** Trailing glyph, for actions that lead somewhere. */
    trailing?: React.ReactNode;
}
/**
 * Press physics on every action. `whileTap` fires on pointerdown, so the button
 * answers before the handler does — the difference between a button that works
 * and a button that feels like it works.
 */
export declare function EmptyAction({ emphasis, icon, trailing, className, children, ...props }: EmptyActionProps): React.JSX.Element;
export interface EmptyPanelProps {
    /** The panel's own title — the screen the reader is standing on. */
    title?: React.ReactNode;
    meta?: React.ReactNode;
    toolbar?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    bodyClassName?: string;
}
/** The product chrome around the message. An empty state with no surface under it reads as an error page. */
export declare function EmptyPanel({ title, meta, toolbar, children, className, bodyClassName, }: EmptyPanelProps): React.JSX.Element;
export interface GhostRowsProps {
    rows?: number;
    /** Where the fade runs. `up` puts solid rows at the bottom of the stack. */
    fade?: 'down' | 'up';
    className?: string;
}
/** The list that would have been here, drawn faint so the layout keeps its shape. */
export declare function GhostRows({ rows, fade, className }: GhostRowsProps): React.JSX.Element;
export declare function Kbd({ children, className }: {
    children: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function EmptyHint({ keys, children, className, }: {
    keys?: string[];
    children: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export interface EmptyMeterProps {
    /** 0 to 1. Values above 1 are clamped, because a full bar is the message. */
    value: number;
    tone?: EmptyTone;
    className?: string;
}
export declare function EmptyMeter({ value, tone, className }: EmptyMeterProps): React.JSX.Element;
export declare function StatusDot({ tone, className, }: {
    tone?: EmptyTone;
    className?: string;
}): React.JSX.Element;
/** A dotted target the reader can drop something on, or click to start one. */
export declare function DropTarget({ active, children, className, ...props }: React.HTMLAttributes<HTMLDivElement> & {
    active?: boolean;
}): React.JSX.Element;
export {};
