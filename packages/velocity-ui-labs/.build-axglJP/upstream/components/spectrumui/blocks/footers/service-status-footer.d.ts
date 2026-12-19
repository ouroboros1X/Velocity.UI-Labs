import { type FooterSocial } from "./footer-kit.js";
export type ServiceStatusFooterVariant = 'Grid' | 'Bar';
export type ServiceHealth = 'operational' | 'degraded' | 'outage' | 'maintenance';
export interface FooterService {
    name: string;
    health: ServiceHealth;
    history: number[];
    uptime: string;
}
export interface ServiceStatusFooterProps {
    socials?: FooterSocial[];
    brand: string;
    services: FooterService[];
    incidents?: string[];
    statusHref?: string;
    links?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    variant?: ServiceStatusFooterVariant;
    className?: string;
}
export declare function ServiceStatusFooter({ socials, brand, services, incidents, statusHref, links, copyright, variant, className, }: ServiceStatusFooterProps): import("react").JSX.Element;
export default ServiceStatusFooter;
