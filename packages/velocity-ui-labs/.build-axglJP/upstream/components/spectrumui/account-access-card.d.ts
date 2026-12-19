import * as React from "react";
export interface AccountCredential {
    email: string;
    /** How many password dots get "typed" for this account. */
    passwordLength?: number;
}
export interface AccountAccessCardProps {
    title?: string;
    description?: string;
    emailLabel?: string;
    passwordLabel?: string;
    forgotLabel?: string;
    buttonLabel?: string;
    buttonIcon?: React.ReactNode;
    dangerTitle?: string;
    dangerDescription?: string;
    /** Accounts the card cycles through, typing each one in. */
    credentials?: AccountCredential[];
    /** Turn the auto-fill animation off and show static values. */
    animated?: boolean;
    emailValue?: string;
    passwordValue?: string;
    onSubmit?: () => void;
    onForgot?: () => void;
    onDanger?: () => void;
    className?: string;
}
export declare function AccountAccessCard({ title, description, emailLabel, passwordLabel, forgotLabel, buttonLabel, buttonIcon, dangerTitle, dangerDescription, credentials, animated, emailValue, passwordValue, onSubmit, onForgot, onDanger, className, }: AccountAccessCardProps): React.JSX.Element;
