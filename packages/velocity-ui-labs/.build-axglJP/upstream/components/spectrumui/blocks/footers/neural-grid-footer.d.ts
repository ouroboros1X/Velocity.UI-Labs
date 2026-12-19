import { type FooterSocial } from "./footer-kit.js";
export type NeuralGridFooterVariant = 'Lattice' | 'Constellation';
export interface NeuralGridFooterProps {
    socials?: FooterSocial[];
    brand: string;
    headline?: string;
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    legal?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    radius?: number;
    variant?: NeuralGridFooterVariant;
    className?: string;
}
export declare function NeuralGridFooter({ socials, brand, headline, groups, legal, copyright, radius, variant, className, }: NeuralGridFooterProps): import("react").JSX.Element;
export default NeuralGridFooter;
