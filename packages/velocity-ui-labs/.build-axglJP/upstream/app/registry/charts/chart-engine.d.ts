import * as React from 'react';
export declare const marketVarsClassName = "[--spectrum-chart-up:#059669] [--spectrum-chart-down:#e11d48] [--spectrum-chart-surface:#fff] dark:[--spectrum-chart-up:#34d399] dark:[--spectrum-chart-down:#fb7185] dark:[--spectrum-chart-surface:#0a0a0a]";
export declare const UP = "var(--spectrum-chart-up)";
export declare const DOWN = "var(--spectrum-chart-down)";
export declare const SURFACE = "var(--spectrum-chart-surface)";
export declare const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
export type Candle = {
    t: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
};
export type MarketRange = {
    label: string;
    bars: number | null;
};
export declare const MARKET_RANGES: MarketRange[];
export declare function mulberry32(seed: number): () => number;
export declare const DAY_MS = 86400000;
export declare function generateCandles({ seed, count, start, drift, vol, startedAt, }: {
    seed: number;
    count: number;
    start: number;
    drift: number;
    vol: number;
    startedAt: number;
}): Candle[];
export declare function round2(v: number): number;
export declare const SOL_MARKET: Candle[];
export declare const AAPL_MARKET: Candle[];
export declare const BTC_MARKET: Candle[];
export declare function formatMoney(value: number, compact?: boolean): string;
export declare function formatSignedPct(value: number): string;
export declare const DATE_SHORT: Intl.DateTimeFormat;
export declare const DATE_FULL: Intl.DateTimeFormat;
export declare function formatAxisPrice(value: number): string;
export declare function niceTicks(lo: number, hi: number, target?: number): number[];
export declare function monotonePath(points: {
    x: number;
    y: number;
}[]): string;
export declare const MORPH_SAMPLES = 132;
export declare function resample(values: number[], n?: number): number[];
export declare function usePrefersReducedMotion(): boolean;
export declare function useElementWidth<T extends HTMLElement>(): readonly [React.RefObject<T | null>, number];
export declare const easeOutCubic: (t: number) => number;
export declare function useTween(target: number[], { duration, enabled }?: {
    duration?: number | undefined;
    enabled?: boolean | undefined;
}): number[];
export declare function useTweenNumber(target: number, options?: {
    duration?: number;
    enabled?: boolean;
}): number;
export declare const KEYFRAMES = "\n@keyframes spectrum-mc-rise {\n  from { transform: scaleY(0); opacity: 0; }\n  to   { transform: scaleY(1); opacity: 1; }\n}\n@keyframes spectrum-mc-draw {\n  from { stroke-dashoffset: 1; }\n  to   { stroke-dashoffset: 0; }\n}\n@keyframes spectrum-mc-fade {\n  from { opacity: 0; }\n  to   { opacity: 1; }\n}\n@keyframes spectrum-sk-pulse {\n  from { opacity: 1; }\n  to   { opacity: 0.4; }\n}\n@keyframes spectrum-mc-enter {\n  from { opacity: 0; transform: translateY(6px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n@keyframes spectrum-mc-grow {\n  from { transform: scaleX(0); }\n  to   { transform: scaleX(1); }\n}\n@keyframes spectrum-mc-flash {\n  from { opacity: 0.2; }\n  to   { opacity: 0; }\n}\n@keyframes spectrum-mc-ping {\n  0%   { r: 4; opacity: 0.55; }\n  70%  { r: 13; opacity: 0; }\n  100% { r: 13; opacity: 0; }\n}\n";
export declare function Keyframes(): React.JSX.Element;
export declare function RollingNumber({ value, format, className, animate, }: {
    value: number;
    format: (value: number) => string;
    className?: string;
    animate?: boolean;
}): React.JSX.Element;
export declare function RangeSelector({ ranges, value, onChange, reduce, }: {
    ranges: MarketRange[];
    value: string;
    onChange: (label: string) => void;
    reduce: boolean;
}): React.JSX.Element;
export type BookLevel = {
    price: number;
    size: number;
    total: number;
};
export type OrderBook = {
    mid: number;
    spread: number;
    bids: BookLevel[];
    asks: BookLevel[];
};
export declare function generateOrderBook({ mid, seed, levels, tick, depth, }: {
    mid: number;
    seed: number;
    levels?: number;
    tick?: number;
    depth?: number;
}): OrderBook;
export type TreemapInput = {
    label: string;
    weight: number;
    change: number;
    name?: string;
};
export type TreemapTile = TreemapInput & {
    x: number;
    y: number;
    w: number;
    h: number;
};
export declare function squarify(items: TreemapInput[], width: number, height: number): TreemapTile[];
export declare function changeColor(change: number, cap?: number): string;
export declare const seriesVarsClassName = "[--spectrum-series-1:#2563eb] [--spectrum-series-2:#f59e0b] [--spectrum-series-3:#0d9488] [--spectrum-series-4:#7c3aed] [--spectrum-series-5:#db2777] [--spectrum-series-6:#64748b] [--spectrum-track:#ececef] [--spectrum-chart-surface:#fff] [--spectrum-chart-up:#059669] [--spectrum-chart-down:#e11d48] dark:[--spectrum-series-1:#60a5fa] dark:[--spectrum-series-2:#fbbf24] dark:[--spectrum-series-3:#2dd4bf] dark:[--spectrum-series-4:#a78bfa] dark:[--spectrum-series-5:#f472b6] dark:[--spectrum-series-6:#94a3b8] dark:[--spectrum-track:#26262b] dark:[--spectrum-chart-surface:#0a0a0a] dark:[--spectrum-chart-up:#34d399] dark:[--spectrum-chart-down:#fb7185]";
export declare const SERIES_COLORS: readonly ["var(--spectrum-series-1)", "var(--spectrum-series-2)", "var(--spectrum-series-3)", "var(--spectrum-series-4)", "var(--spectrum-series-5)", "var(--spectrum-series-6)"];
export declare const TRACK = "var(--spectrum-track)";
export declare const textHalo: {
    readonly paintOrder: "stroke";
    readonly stroke: "var(--spectrum-chart-surface)";
    readonly strokeWidth: 3.5;
    readonly strokeLinejoin: "round";
};
export declare function intensityColor(t: number, hue?: string): string;
export declare function formatCount(value: number, digits?: number): string;
export declare function formatPct(value: number, digits?: number): string;
export declare function onFillClass(intensity: number): "fill-white dark:fill-neutral-950" | "fill-neutral-900 dark:fill-white";
export type ChartStatus = 'ready' | 'loading' | 'empty' | 'error';
export type SkeletonVariant = 'bars' | 'line' | 'grid' | 'rows' | 'arc' | 'cards';
export declare function ChartSkeleton({ variant, height, className, }: {
    variant?: SkeletonVariant;
    height?: number;
    className?: string;
}): React.JSX.Element;
export declare function ChartEmpty({ height, variant, title, description, action, }: {
    height?: number;
    variant?: SkeletonVariant;
    title?: string;
    description?: string;
    action?: React.ReactNode;
}): React.JSX.Element;
export declare function ChartError({ height, variant, title, description, onRetry, retryLabel, }: {
    height?: number;
    variant?: SkeletonVariant;
    title?: string;
    description?: string;
    onRetry?: () => void;
    retryLabel?: string;
}): React.JSX.Element;
export declare function ChartState({ status, height, variant, empty, error, onRetry, children, }: {
    status?: ChartStatus;
    height?: number;
    variant?: SkeletonVariant;
    empty?: {
        title?: string;
        description?: string;
        action?: React.ReactNode;
    };
    error?: {
        title?: string;
        description?: string;
        retryLabel?: string;
    };
    onRetry?: () => void;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function useHoverIndexKeys({ count, setIndex, clear, }: {
    count: number;
    setIndex: React.Dispatch<React.SetStateAction<number | null>>;
    clear?: () => void;
}): (event: React.KeyboardEvent) => void;
export declare function ChartDataTable({ caption, columns, rows, }: {
    caption: string;
    columns: string[];
    rows: (string | number)[][];
}): React.JSX.Element;
export declare function Stat({ ready, children }: {
    ready: boolean;
    children: React.ReactNode;
}): React.JSX.Element;
