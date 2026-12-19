import * as React from 'react';
import { type Candle, type ChartStatus } from "./chart-engine.js";
type Outcome = 'ok' | 'empty' | 'fail';
export declare function useChartData(outcome: Outcome): {
    data: Candle[];
    status: ChartStatus;
    reload: () => void;
};
export declare function FetchRecipe({ className }: {
    className?: string;
}): React.JSX.Element;
export declare function toChartStatus({ isLoading, error, rows, }: {
    isLoading: boolean;
    error?: unknown;
    rows?: readonly unknown[] | null;
}): ChartStatus;
export declare function QueryRecipe({ className }: {
    className?: string;
}): React.JSX.Element;
export declare function StreamRecipe({ className }: {
    className?: string;
}): React.JSX.Element;
export declare function DefaultChartData(props: {
    className?: string;
}): React.JSX.Element;
export {};
