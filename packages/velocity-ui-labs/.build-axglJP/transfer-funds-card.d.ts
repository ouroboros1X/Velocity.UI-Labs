import * as React from "react";
export interface TransferSummaryRow {
    label: string;
    value: string;
    emphasized?: boolean;
}
export interface TransferFundsCardProps {
    title?: string;
    description?: string;
    amountLabel?: string;
    currencySymbol?: string;
    amount?: string;
    fromLabel?: string;
    fromAccount?: string;
    toLabel?: string;
    toAccount?: string;
    summary?: TransferSummaryRow[];
    buttonLabel?: string;
    onConfirm?: () => void;
    onClose?: () => void;
    className?: string;
}
export declare function TransferFundsCard({ title, description, amountLabel, currencySymbol, amount, fromLabel, fromAccount, toLabel, toAccount, summary, buttonLabel, onConfirm, onClose, className, }: TransferFundsCardProps): React.JSX.Element;
