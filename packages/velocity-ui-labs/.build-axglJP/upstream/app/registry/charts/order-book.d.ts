import * as React from 'react';
import { type ChartStatus, type OrderBook } from "./chart-engine.js";
export declare const SOL_LADDER: OrderBook;
export declare const ETH_LADDER: OrderBook;
export interface OrderBookProps {
    className?: string;
    book?: OrderBook;
    symbol?: string;
    live?: boolean;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function OrderBookLadder({ className, book, symbol, live, status, onRetry, }: OrderBookProps): React.JSX.Element;
export declare function DefaultOrderBook(props: OrderBookProps): React.JSX.Element;
export declare function LiveOrderBook(props: OrderBookProps): React.JSX.Element;
export declare function EthereumOrderBook(props: OrderBookProps): React.JSX.Element;
