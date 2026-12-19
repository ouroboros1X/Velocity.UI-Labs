import * as React from "react";
export interface NumberFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> {
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    onValueChange?: (value: number) => void;
}
export declare function NumberField({ value, defaultValue, min, max, step, onValueChange, disabled, className, ...props }: NumberFieldProps): React.JSX.Element;
export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type"> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    onClear?: () => void;
}
export declare function SearchField({ value, defaultValue, onValueChange, onClear, disabled, className, ...props }: SearchFieldProps): React.JSX.Element;
export interface ColorPickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type"> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
}
export declare function ColorPicker({ value, defaultValue, onValueChange, className, ...props }: ColorPickerProps): React.JSX.Element;
export interface MeterProps extends Omit<React.MeterHTMLAttributes<HTMLMeterElement>, "value" | "min" | "max"> {
    min?: number;
    max?: number;
    value: number;
}
export declare function Meter({ value, min, max, className, ...props }: MeterProps): React.JSX.Element;
export interface CloseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
}
export declare function CloseButton({ className, "aria-label": label, ...props }: CloseButtonProps): React.JSX.Element;
export interface NumberValueProps extends React.HTMLAttributes<HTMLSpanElement> {
    value: number;
    duration?: number;
    format?: Intl.NumberFormatOptions;
    locale?: string;
}
export declare function NumberValue({ value, duration, format, locale, className, ...props }: NumberValueProps): React.JSX.Element;
