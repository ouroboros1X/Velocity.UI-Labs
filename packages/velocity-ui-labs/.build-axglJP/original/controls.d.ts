import * as React from "react";
export interface ChoiceOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface AutocompleteProps {
    options: ChoiceOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    label: string;
    disabled?: boolean;
    className?: string;
}
export declare function Autocomplete({ options, value, defaultValue, onValueChange, placeholder, label, disabled, className }: AutocompleteProps): React.JSX.Element;
export interface CheckboxGroupProps {
    options: ChoiceOption[];
    label: string;
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    disabled?: boolean;
    className?: string;
}
export declare function CheckboxGroup({ options, label, value, defaultValue, onValueChange, disabled, className }: CheckboxGroupProps): React.JSX.Element;
export interface RadioButtonGroupProps {
    options: ChoiceOption[];
    label: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    className?: string;
}
export declare function RadioButtonGroup({ options, label, value, defaultValue, onValueChange, disabled, className }: RadioButtonGroupProps): React.JSX.Element;
export interface DateFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange"> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
}
export declare function DateField({ value, defaultValue, onValueChange, className, ...props }: DateFieldProps): React.JSX.Element;
export interface DatePickerProps {
    value?: Date;
    defaultValue?: Date;
    onValueChange?: (date: Date | undefined) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
}
export declare function DatePicker({ value, defaultValue, onValueChange, placeholder, disabled, className }: DatePickerProps): React.JSX.Element;
export interface DateRangeValue {
    start: string;
    end: string;
}
export interface DateRangePickerProps {
    value?: DateRangeValue;
    defaultValue?: DateRangeValue;
    onValueChange?: (value: DateRangeValue) => void;
    disabled?: boolean;
    className?: string;
}
export declare function DateRangePicker({ value, defaultValue, onValueChange, disabled, className }: DateRangePickerProps): React.JSX.Element;
export interface ProgressCircleProps {
    value: number;
    max?: number;
    label: string;
    size?: number;
    className?: string;
}
export declare function ProgressCircle({ value, max, label, size, className }: ProgressCircleProps): React.JSX.Element;
export interface ChipProps extends React.ComponentProps<"span"> {
    onRemove?: () => void;
    removeLabel?: string;
}
export declare function Chip({ onRemove, removeLabel, className, children, ...props }: ChipProps): React.JSX.Element;
export interface TrendChipProps extends ChipProps {
    value: number;
    suffix?: string;
}
export declare function TrendChip({ value, suffix, children, ...props }: TrendChipProps): React.JSX.Element;
export interface ScrollShadowProps extends React.ComponentProps<"div"> {
    axis?: "vertical" | "horizontal";
}
export declare function ScrollShadow({ axis, className, onScroll, ...props }: ScrollShadowProps): React.JSX.Element;
export interface DataGridColumn<T> {
    id: string;
    header: string;
    cell: (row: T) => React.ReactNode;
    sortValue?: (row: T) => string | number;
}
export interface DataGridProps<T> {
    rows: T[];
    columns: DataGridColumn<T>[];
    getRowId: (row: T) => string;
    label: string;
    selectedIds?: string[];
    defaultSelectedIds?: string[];
    onSelectionChange?: (ids: string[]) => void;
    selectable?: boolean;
    emptyMessage?: string;
    className?: string;
}
export declare function DataGrid<T>({ rows, columns, getRowId, label, selectedIds, defaultSelectedIds, onSelectionChange, selectable, emptyMessage, className }: DataGridProps<T>): React.JSX.Element;
