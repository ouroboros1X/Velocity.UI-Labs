import * as React from 'react';
import type { TooltipProps } from 'recharts';
export declare const MONTHLY_TRAFFIC: {
    month: string;
    desktop: number;
    mobile: number;
}[];
export declare const BROWSER_SHARE: {
    name: string;
    value: number;
}[];
export declare const RADAR_METRICS: {
    metric: string;
    desktop: number;
    mobile: number;
}[];
export type CandlePoint = {
    date: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
};
export type PricePoint = {
    time: string;
    price: number;
};
export type SparkPoint = {
    i: number;
    value: number;
};
export type WatchlistRow = {
    symbol: string;
    name: string;
    price: number;
    change: number;
    series: SparkPoint[];
};
export declare const SOL_CANDLES: CandlePoint[];
export declare const AAPL_CANDLES: CandlePoint[];
export declare const SOL_PRICE: PricePoint[];
export declare const NVDA_PRICE: PricePoint[];
export declare const ETH_PRICE: PricePoint[];
export declare const SOLANA_TVL: PricePoint[];
export declare const WATCHLIST: WatchlistRow[];
export declare function formatUsd(value: number, compact?: boolean): string;
export declare function formatPct(value: number): string;
export declare function seriesDelta(values: number[]): number;
export declare const SERIES: {
    readonly desktop: {
        readonly label: "Desktop";
        readonly color: "var(--spectrum-chart-1)";
    };
    readonly mobile: {
        readonly label: "Mobile";
        readonly color: "var(--spectrum-chart-2)";
    };
};
export declare const CHART_COLORS: readonly ["var(--spectrum-chart-1)", "var(--spectrum-chart-2)", "var(--spectrum-chart-3)", "var(--spectrum-chart-4)", "var(--spectrum-chart-5)"];
export declare const chartVarsClassName = "[--spectrum-chart-1:#2563eb] [--spectrum-chart-2:#f59e0b] [--spectrum-chart-3:#0d9488] [--spectrum-chart-4:#7c3aed] [--spectrum-chart-5:#64748b] [--spectrum-chart-surface:#fff] [--spectrum-chart-up:#059669] [--spectrum-chart-down:#e11d48] dark:[--spectrum-chart-1:#60a5fa] dark:[--spectrum-chart-2:#fbbf24] dark:[--spectrum-chart-3:#2dd4bf] dark:[--spectrum-chart-4:#a78bfa] dark:[--spectrum-chart-5:#94a3b8] dark:[--spectrum-chart-surface:#0a0a0a] dark:[--spectrum-chart-up:#34d399] dark:[--spectrum-chart-down:#fb7185]";
export declare const chartVarsNeutral = "[--spectrum-chart-1:#171717] [--spectrum-chart-2:#737373] [--spectrum-chart-3:#52525b] [--spectrum-chart-4:#a3a3a3] [--spectrum-chart-5:#d4d4d8] [--spectrum-chart-surface:#fff] [--spectrum-chart-up:#059669] [--spectrum-chart-down:#e11d48] dark:[--spectrum-chart-1:#f5f5f5] dark:[--spectrum-chart-2:#a3a3a3] dark:[--spectrum-chart-3:#d4d4d8] dark:[--spectrum-chart-4:#737373] dark:[--spectrum-chart-5:#52525b] dark:[--spectrum-chart-surface:#0a0a0a] dark:[--spectrum-chart-up:#34d399] dark:[--spectrum-chart-down:#fb7185]";
export declare const EASE_OUT: readonly [0.23, 1, 0.32, 1];
export declare const BAR_STAGGER = 0.04;
export declare const BAR_GROW = 0.22;
export declare const REVEAL_DURATION = 0.28;
export declare const HOVER_MS = 160;
export declare const HOVER_OPACITY = 0.28;
export declare const HOVER_TRANSITION = "opacity 160ms cubic-bezier(0.23, 1, 0.32, 1)";
export type BarFillVariant = 'default' | 'hatched' | 'duotone' | 'duotone-reverse' | 'gradient' | 'stripped';
export type AreaFillVariant = 'gradient' | 'gradient-reverse' | 'solid' | 'hatched' | 'dotted';
export type StrokeVariant = 'solid' | 'dashed' | 'animated-dashed';
export declare function useChartId(prefix?: string): string;
export declare function useChartMotion(): {
    reduce: boolean;
    isAnimationActive: boolean;
    animationDuration: number;
    ease: readonly [0.23, 1, 0.32, 1];
};
export declare function useIntroStartedAt(): number;
export declare function HoverIndexProvider({ value, children, }: {
    value: number | null;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function readActiveTooltipIndex(state: {
    activeTooltipIndex?: number | string | null;
}): number | null;
export declare function strokeDasharray(variant: StrokeVariant): "5 5" | undefined;
export declare function ChartFrame({ className, children, }: {
    className?: string;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function ChartPlotSurface({ children, className, }: {
    children: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function ChartLegend({ items, className, }: {
    items?: {
        label: string;
        color: string;
    }[];
    className?: string;
}): React.JSX.Element;
export declare function ChartTooltipContent({ active, payload, label, }: TooltipProps<number, string>): React.JSX.Element;
export declare const axisTick: {
    readonly fill: "currentColor";
    readonly fontSize: 11;
    readonly fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
};
export declare const chartGrid: {
    vertical: false;
    stroke: string;
    strokeOpacity: number;
    strokeDasharray: string;
};
export declare const chartXAxis: {
    axisLine: false;
    tickLine: false;
    tickMargin: number;
    tick: {
        readonly fill: "currentColor";
        readonly fontSize: 11;
        readonly fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
    };
    minTickGap: number;
};
export declare const chartYAxis: {
    axisLine: false;
    tickLine: false;
    tickMargin: number;
    tick: {
        readonly fill: "currentColor";
        readonly fontSize: 11;
        readonly fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
    };
    width: number;
};
export declare function ChartGlowFilter({ id }: {
    id: string;
}): React.JSX.Element;
export declare function RevealMask({ id, introStartedAt, reduce, }: {
    id: string;
    introStartedAt: number;
    reduce?: boolean;
}): React.JSX.Element;
export declare function AnimatedDashedStroke(): React.JSX.Element | null;
export type ChartDotRenderProps = {
    cx?: number;
    cy?: number;
    fill?: string;
    index?: number;
};
export declare function ChartRestingDot({ cx, cy, color, maskId, r, }: {
    cx?: number;
    cy?: number;
    color: string;
    maskId?: string;
    r?: number;
}): React.JSX.Element | null;
export declare function ChartActiveDot({ cx, cy, color, }: {
    cx?: number;
    cy?: number;
    color?: string;
}): React.JSX.Element | null;
type GrowAxis = {
    index?: number;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    fill?: string;
    background?: {
        x?: number;
        y?: number;
        width?: number;
        height?: number;
    };
};
export type GrowBarOptions = {
    horizontal?: boolean;
    introStartedAt: number;
    dataLength: number;
    reduce?: boolean;
    radius?: number | [number, number, number, number];
    stripped?: boolean;
    glowId?: string;
};
export declare function GrowBar({ x, y, width, height, fill, index, background, horizontal, introStartedAt, dataLength, reduce, radius, stripped, glowId, }: GrowAxis & GrowBarOptions): React.JSX.Element;
export declare function createGrowBarShape(options: GrowBarOptions): {
    (props: unknown): React.JSX.Element;
    displayName: string;
};
export declare function markOpacity(active: string | number | null, key: string | number): 1 | 0.28;
export declare function BarFillDefs({ id, color, variant, }: {
    id: string;
    color: string;
    variant: BarFillVariant;
}): React.JSX.Element;
export declare function barFillUrl(id: string, variant: BarFillVariant, color: string): string;
export declare function AreaFillDefs({ id, color, variant, }: {
    id: string;
    color: string;
    variant: AreaFillVariant;
}): React.JSX.Element;
export declare function areaFillUrl(id: string, variant: AreaFillVariant, color: string): string;
export declare function ChartLoadingBars({ count }: {
    count?: number;
}): React.JSX.Element;
export {};
