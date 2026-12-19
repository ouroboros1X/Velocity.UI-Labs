export interface PriceFigureProps {
    value: number;
    currency?: string;
    decimals?: number;
    className?: string;
}
export declare function PriceFigure({ value, currency, decimals, className }: PriceFigureProps): import("react").JSX.Element;
export default PriceFigure;
