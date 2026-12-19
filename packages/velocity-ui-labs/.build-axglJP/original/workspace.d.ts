import { type ReactNode } from "react";
type Section = {
    id: string;
    title: string;
    content: ReactNode;
};
type Task = {
    id: string;
    label: string;
    done?: boolean;
};
type Person = {
    name: string;
    role: string;
    detail: string;
};
export declare function ProjectDashboard({ initialTasks, onChange }: {
    initialTasks: Task[];
    onChange?: (tasks: Task[]) => void;
}): import("react").JSX.Element;
export declare function DailyAgenda({ days, onAttendance }: {
    days: {
        date: string;
        sessions: Task[];
    }[];
    onAttendance?: (day: string, id: string, done: boolean) => void;
}): import("react").JSX.Element;
export declare function TeamDirectory({ people }: {
    people: Person[];
}): import("react").JSX.Element;
export declare function MemberPermissions({ initialMembers, roles, onChange }: {
    initialMembers: {
        email: string;
        role: string;
    }[];
    roles: string[];
    onChange?: (members: {
        email: string;
        role: string;
    }[]) => void;
}): import("react").JSX.Element;
export declare function OpportunityList({ initialDeals, stages, onStage }: {
    initialDeals: {
        id: string;
        account: string;
        details: string;
        stage: string;
    }[];
    stages: string[];
    onStage?: (id: string, stage: string) => void;
}): import("react").JSX.Element;
export declare function AlertInbox({ updates, onDigest }: {
    updates: {
        id: string;
        title: string;
    }[];
    onDigest?: (enabled: boolean) => void;
}): import("react").JSX.Element;
export declare function LocalMailbox({ messages, onSend }: {
    messages: {
        id: string;
        subject: string;
        body: string;
    }[];
    onSend?: (to: string, body: string) => void;
}): import("react").JSX.Element;
export declare function ConversationPanel({ threads, reply }: {
    threads: {
        name: string;
        messages: string[];
    }[];
    reply?: (message: string, recipient: string) => string;
}): import("react").JSX.Element;
export declare function WorkspaceMenu({ workspaces, groups, onSwitch }: {
    workspaces: string[];
    groups: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    onSwitch?: (workspace: string) => void;
}): import("react").JSX.Element;
export declare function PromptPlayground({ models, onRun }: {
    models: string[];
    onRun?: (request: {
        model: string;
        prompt: string;
        temperature: number;
    }) => void;
}): import("react").JSX.Element;
export declare function WorkspaceSetup({ goals, onFinish }: {
    goals: string[];
    onFinish: (name: string, goal: string) => void;
}): import("react").JSX.Element;
export declare function AccountSettings({ initialName, sessions, onSave }: {
    initialName: string;
    sessions: string[];
    onSave?: (name: string, alerts: boolean) => void;
}): import("react").JSX.Element;
export declare function AuthenticationPanel({ onCredentials, onRecovery, onVerify }: {
    onCredentials: (action: "login" | "register", email: string, password: string, name?: string) => Promise<void>;
    onRecovery: (email: string) => void;
    onVerify: (code: string) => void;
}): import("react").JSX.Element;
export declare function AnnouncementBanner({ messages, interval }: {
    messages: string[];
    interval?: number;
}): import("react").JSX.Element | null;
export declare function BookingPicker({ slots, onBook }: {
    slots: string[];
    onBook?: (value: string) => void;
}): import("react").JSX.Element;
export declare function CookiePreferences({ categories, onSave }: {
    categories: string[];
    onSave: (allowed: string[]) => void;
}): import("react").JSX.Element;
export declare function SearchableFAQ({ items }: {
    items: Section[];
}): import("react").JSX.Element;
export declare function FeatureExplorer({ features }: {
    features: Section[];
}): import("react").JSX.Element;
export declare function EarlyAccessHero({ title, description, onJoin }: {
    title: string;
    description: string;
    onJoin: (email: string) => void;
}): import("react").JSX.Element;
export {};
