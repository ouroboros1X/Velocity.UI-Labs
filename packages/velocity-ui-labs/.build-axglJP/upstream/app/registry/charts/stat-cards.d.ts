import * as React from 'react';
import { type ChartStatus } from "./chart-engine.js";
export type StatCardData = {
    label: string;
    series?: number[];
    value?: number;
    previous?: number;
    progress?: number;
    format?: (value: number) => string;
    goodWhen?: 'up' | 'down';
    deltaLabel?: string;
    caption?: string;
};
export declare const STAT_CARDS: StatCardData[];
export declare const BUDGET_CARDS: StatCardData[];
export interface StatCardsProps {
    className?: string;
    cards?: StatCardData[];
    columns?: 1 | 2 | 3 | 4;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function StatCards({ className, cards, columns, status, onRetry, }: StatCardsProps): React.JSX.Element;
export declare function DefaultStatCards(props: StatCardsProps): React.JSX.Element;
export declare function BudgetStatCards(props: StatCardsProps): React.JSX.Element;
