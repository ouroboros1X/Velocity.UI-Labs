export interface Insight {
    id: string;
    label: string;
    value: string;
    change?: number;
    spark?: number[];
    note?: string;
}
export type InsightCardsVariant = 'Grid' | 'Row';
export interface InsightCardsProps {
    insights: Insight[];
    variant?: InsightCardsVariant;
    className?: string;
}
export declare function InsightCards({ insights, variant, className }: InsightCardsProps): import("react").JSX.Element;
export default InsightCards;
