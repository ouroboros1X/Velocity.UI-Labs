import * as React from 'react';
export type InviteEmptyVariant = 'Invite' | 'Link' | 'Sent';
export interface InviteSeat {
    name: string;
    src: string;
}
export interface InviteCandidate extends InviteSeat {
    id: string;
    /** Why this person is suggested — an org, a shared project, a past repo. */
    detail: string;
}
export interface InviteEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    owner?: InviteSeat;
    /**
     * People the reader already works with, shown as faces rather than as dashed
     * holes. An empty team screen that offers only placeholders asks them to
     * remember an address; this asks them to recognise someone, which is the
     * easier of the two by a long way.
     */
    candidates?: InviteCandidate[];
    inviteLink?: string;
    placeholder?: string;
    sendLabel?: string;
    onInvite?: (value: string) => void;
    variant?: InviteEmptyVariant;
    className?: string;
}
export declare function InviteEmpty({ panelTitle, title, description, owner, candidates, inviteLink, placeholder, sendLabel, onInvite, variant, className, }: InviteEmptyProps): React.JSX.Element;
