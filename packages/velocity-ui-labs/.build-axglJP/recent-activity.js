// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'motion/react';
import { Bug, CalendarClock, ChartNoAxesColumn, Clock, Code2, FileText, Globe, Handshake, Headphones, Kanban, LineChart, Mail, Search, Server, ShieldCheck, UserCheck, Workflow, } from 'lucide-react';
import { cn } from "./utils.js";
const DEFAULT_ITEMS = [
    {
        icon: _jsx(Mail, {}),
        title: 'Personalized Email',
        duration: '15s',
        description: 'Personalized Email sent to ••••• @gmail.com',
        timeAgo: '15H',
    },
    {
        icon: _jsx(UserCheck, {}),
        title: 'Peer Review',
        description: 'Reviewed and approved 2 outputs from Content Drafting Agent',
        timeAgo: '30H',
    },
    {
        icon: _jsx(FileText, {}),
        title: 'Content Drafting',
        description: 'Generated draft campaign brief',
        timeAgo: '40M',
    },
    {
        icon: _jsx(ShieldCheck, {}),
        title: 'Admin Approval',
        description: 'Final approval of marketing copy before publishing',
        timeAgo: '20H',
    },
    {
        icon: _jsx(ChartNoAxesColumn, {}),
        title: 'Weekly Campaign Report',
        duration: '2m',
        description: 'Generated campaign performance report',
        timeAgo: '18H',
    },
    {
        icon: _jsx(Search, {}),
        title: 'SEO Audit',
        duration: '5m',
        description: 'Checked 50 web pages for SEO health and compliance',
        timeAgo: '12H',
    },
    {
        icon: _jsx(LineChart, {}),
        title: 'Price Monitoring Agent',
        description: 'Checked competitor prices for top-selling products',
        timeAgo: '25H',
    },
    {
        icon: _jsx(Globe, {}),
        title: 'Research',
        duration: '2m',
        description: 'Searched 25 webpages for industry trends',
        timeAgo: '25S',
    },
    {
        icon: _jsx(CalendarClock, {}),
        title: 'Social Media Manager',
        duration: '25S',
        description: 'Scheduled posts for the next month',
        timeAgo: '10H',
    },
    {
        icon: _jsx(Handshake, {}),
        title: 'Sales Representative',
        duration: '25S',
        description: 'Closed 5 deals with new clients',
        timeAgo: '35H',
    },
    {
        icon: _jsx(Headphones, {}),
        title: 'Customer Support',
        duration: '25S',
        description: 'Resolved 100 support tickets',
        timeAgo: '20H',
    },
    {
        icon: _jsx(Bug, {}),
        title: 'Quality Assurance',
        duration: '25S',
        description: 'Tested 20 features for bugs',
        timeAgo: '15H',
    },
    {
        icon: _jsx(Code2, {}),
        title: 'Frontend Developer',
        duration: '25S',
        description: 'Implemented 10 new UI components',
        timeAgo: '30H',
    },
    {
        icon: _jsx(Server, {}),
        title: 'Backend Developer',
        duration: '25S',
        description: 'Built 5 new API endpoints',
        timeAgo: '25H',
    },
    {
        icon: _jsx(Kanban, {}),
        title: 'Project Manager',
        duration: '25S',
        description: 'Led the team through 3 project phases',
        timeAgo: '40H',
    },
];
function TimeChip({ value }) {
    return (_jsxs("span", { className: "inline-flex h-5 shrink-0 items-center gap-[3px] rounded-md border border-border bg-white px-[5px] font-inter text-[10px] font-medium leading-none text-neutral-900/80 dark:bg-neutral-900 dark:text-neutral-100/80", children: [_jsx(Clock, { className: "h-3 w-3 text-neutral-900/50 dark:text-neutral-100/50" }), value] }));
}
export function RecentActivity({ title = 'Recent Activity', titleIcon, items = DEFAULT_ITEMS, className, }) {
    return (_jsx("div", { className: cn('w-full rounded-[26px] border-[0.5px] border-neutral-300 bg-[#f2f2f2] p-1.5 font-inter dark:border-neutral-700 dark:bg-neutral-900', className), children: _jsxs("div", { className: "overflow-hidden rounded-[20px] border-[0.5px] border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-950", children: [_jsxs("div", { className: "flex items-center gap-1.5 border-b border-neutral-200/80 px-[18px] py-[19px] dark:border-neutral-800", children: [_jsx("span", { className: "flex text-neutral-900/80 dark:text-neutral-100/80 [&_svg]:h-4 [&_svg]:w-4", children: titleIcon ?? _jsx(Workflow, {}) }), _jsx("h3", { className: "text-[16px] font-semibold leading-none tracking-[-0.32px] text-neutral-900/80 dark:text-neutral-100/80", children: title })] }), _jsx("div", { children: items.map((item, index) => (_jsxs(motion.div, { initial: { opacity: 0, y: 6 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' }, transition: { duration: 0.35, delay: index * 0.03, ease: 'easeOut' }, className: cn('flex h-[41px] items-center px-[18px] transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900/50', index > 0 && 'border-t border-neutral-200/60 dark:border-neutral-800/60'), children: [_jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-1.5 pr-3 sm:w-[248px] sm:flex-none sm:shrink-0", children: [item.icon ? (_jsx("span", { className: "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border border-neutral-200 text-neutral-900/60 dark:border-neutral-800 dark:text-neutral-100/60 [&_svg]:h-3 [&_svg]:w-3", children: item.icon })) : null, _jsx("span", { className: "ml-1 truncate text-xs font-medium tracking-[-0.24px] text-neutral-900/80 dark:text-neutral-100/80", children: item.title }), item.duration ? _jsx(TimeChip, { value: item.duration }) : null] }), _jsxs("div", { className: "hidden min-w-0 flex-1 items-center gap-3 self-stretch border-l border-neutral-200/60 pl-4 dark:border-neutral-800/60 sm:flex", children: [_jsx("span", { className: "min-w-0 flex-1 truncate text-xs font-medium tracking-[-0.24px] text-neutral-900/60 dark:text-neutral-100/60", children: item.description }), item.timeAgo ? (_jsx("span", { className: "hidden xl:inline-flex", children: _jsx(TimeChip, { value: item.timeAgo }) })) : null] })] }, item.title))) })] }) }));
}
