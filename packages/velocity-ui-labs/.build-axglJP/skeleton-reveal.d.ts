/**
 * Spectrum UI — SkeletonReveal
 *
 * A placeholder that pulses while loading, then cross-fades and un-blurs into
 * the real content. The motion is the "Skeleton loader and reveal" recipe from
 * transitions.dev (Jakub Antalík): its namespaced `t-skel` CSS is embedded
 * verbatim (with one change — the content layer stays in flow so the slot
 * sizes itself), and this component drives the `is-pulsing` / `is-revealed` /
 * `is-resetting` classes from a `loading` prop, including the snap-back when
 * loading starts again.
 *
 * Dependencies: @/lib/utils
 *
 * @example
 * <SkeletonReveal loading={isLoading} skeleton={<RowSkeleton />}>
 *   <Row user={user} />
 * </SkeletonReveal>
 */
import * as React from 'react';
export interface SkeletonRevealProps {
    /** While true the skeleton shows and pulses; flipping to false reveals the content */
    loading: boolean;
    /** Placeholder layer — bring your own bars and avatar */
    skeleton: React.ReactNode;
    /** Real content, rendered in the same slot */
    children: React.ReactNode;
    /** Pulse cycles before settling. Default 1 */
    pulseCount?: number;
    /** One pulse cycle in ms. Default 1000 */
    pulseDuration?: number;
    /** Cross-fade duration in ms. Default 400 */
    revealDuration?: number;
    className?: string;
}
export declare function SkeletonReveal({ loading, skeleton, children, pulseCount, pulseDuration, revealDuration, className, }: SkeletonRevealProps): React.JSX.Element;
