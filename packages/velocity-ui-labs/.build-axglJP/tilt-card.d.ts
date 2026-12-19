/**
 * Spectrum UI — TiltCard
 *
 * A 3D perspective tilt card. The surface rotates toward the pointer with
 * spring smoothing, TiltCardItem children lift toward the viewer on their own
 * translateZ depth for a parallax effect, and a glare highlight follows the
 * pointer across the card. Tilt only engages for mouse pointers and is
 * disabled entirely under prefers-reduced-motion.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <TiltCard className="max-w-sm p-6">
 *   <TiltCardItem depth={60}>Floats above the card</TiltCardItem>
 * </TiltCard>
 */
import React from "react";
export interface TiltCardProps {
    children: React.ReactNode;
    /** Maximum rotation toward the pointer in degrees. Default 12 */
    maxTilt?: number;
    /** Invert the tilt so the card leans away from the pointer. Default false */
    tiltReverse?: boolean;
    /** Scale applied while hovered. Default 1.02 */
    scale?: number;
    /** CSS perspective distance in pixels. Default 1000 */
    perspective?: number;
    /** Show the pointer-following glare highlight. Default true */
    glare?: boolean;
    /** Color at the center of the glare gradient */
    glareColor?: string;
    /** Classes for the outer perspective wrapper */
    containerClassName?: string;
    /** Classes for the card surface */
    className?: string;
}
export interface TiltCardItemProps {
    children: React.ReactNode;
    /** Lift toward the viewer in pixels while the card is hovered. Default 0 */
    depth?: number;
    className?: string;
}
export declare function TiltCard({ children, maxTilt, tiltReverse, scale, perspective, glare, glareColor, containerClassName, className, }: TiltCardProps): React.JSX.Element;
export declare function TiltCardItem({ children, depth, className, }: TiltCardItemProps): React.JSX.Element;
