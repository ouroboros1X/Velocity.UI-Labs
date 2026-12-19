import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
import * as React from "react";
import { cn } from "../../lib/utils.js";
import { Input } from "./input.js";
import { Label } from "./label.js";
const FloatingInput = React.forwardRef(({ className, ...props }, ref) => {
    return (_jsx(Input, { placeholder: " ", className: cn("peer", className), ref: ref, ...props }));
});
FloatingInput.displayName = "FloatingInput";
const FloatingLabel = React.forwardRef(({ className, ...props }, ref) => {
    return (_jsx(Label, { className: cn("peer-focus:secondary peer-focus:dark:secondary absolute inset-s-2 top-2 z-10 origin-left -translate-y-4 scale-75 transform bg-background px-2 text-sm text-gray-500 duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 dark:bg-background peer-focus:rtl:left-auto peer-focus:rtl:translate-x-1/4 cursor-text", className), ref: ref, ...props }));
});
FloatingLabel.displayName = "FloatingLabel";
const FloatingLabelInput = React.forwardRef(({ id, label, ...props }, ref) => {
    return (_jsxs("div", { className: "relative", children: [_jsx(FloatingInput, { ref: ref, id: id, ...props }), _jsx(FloatingLabel, { htmlFor: id, children: label })] }));
});
FloatingLabelInput.displayName = "FloatingLabelInput";
export { FloatingInput, FloatingLabel, FloatingLabelInput };
