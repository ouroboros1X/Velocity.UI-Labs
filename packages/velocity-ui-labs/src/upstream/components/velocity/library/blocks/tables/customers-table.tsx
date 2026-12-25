// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';

import * as React from 'react';
import { DataTable, type DataTableColumn } from "../../../../spectrumui/data-table.js";

type Risk = 'low' | 'medium' | 'high';

interface Customer {
  id: string;
  company: string;
  owner: string;
  avatar: string;
  plan: 'Enterprise' | 'Scale' | 'Team' | 'Starter';
  mrr: number;
  risk: Risk;
  since: string;
}

const CUSTOMERS: Customer[] = [
  {
    id: 'c1',
    company: 'Driftlab',
    owner: 'Freya Lindgren',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(37%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(37%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(37%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
    plan: 'Enterprise',
    mrr: 4200,
    risk: 'low',
    since: 'Jan 2024',
  },
  {
    id: 'c2',
    company: 'Keelworks',
    owner: 'Mateo Alvarez',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(111%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(111%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(111%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
    plan: 'Scale',
    mrr: 1840,
    risk: 'low',
    since: 'Mar 2024',
  },
  {
    id: 'c3',
    company: 'Lumenshift',
    owner: 'Aiko Watanabe',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(222%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(222%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(222%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
    plan: 'Scale',
    mrr: 1420,
    risk: 'medium',
    since: 'Nov 2024',
  },
  {
    id: 'c4',
    company: 'Fernwerk',
    owner: 'Jonas Keller',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(333%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(333%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(333%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
    plan: 'Team',
    mrr: 640,
    risk: 'high',
    since: 'Feb 2025',
  },
  {
    id: 'c5',
    company: 'Copperline',
    owner: 'Zara Osei',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(84%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(84%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(84%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
    plan: 'Team',
    mrr: 520,
    risk: 'low',
    since: 'Jun 2025',
  },
  {
    id: 'c6',
    company: 'Havenpoint',
    owner: 'Nils Bakker',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(121%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(121%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(121%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
    plan: 'Starter',
    mrr: 96,
    risk: 'medium',
    since: 'Apr 2026',
  },
  {
    id: 'c7',
    company: 'Sable & Co',
    owner: 'Leila Haddad',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(185%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(185%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(185%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
    plan: 'Enterprise',
    mrr: 3600,
    risk: 'low',
    since: 'Sep 2023',
  },
];

const RISK_STYLE: Record<Risk, string> = {
  low: 'text-emerald-700 dark:text-emerald-300',
  medium: 'text-amber-700 dark:text-amber-300',
  high: 'text-rose-700 dark:text-rose-300',
};

const RISK_RANK: Record<Risk, number> = { low: 0, medium: 1, high: 2 };

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const columns: DataTableColumn<Customer>[] = [
  {
    id: 'company',
    header: 'Customer',
    sortable: true,
    value: (row) => row.company,
    cell: (row) => (
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={row.avatar}
          alt=""
          loading="lazy"
          width={28}
          height={28}
          className="size-7 shrink-0 rounded-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
        <span className="min-w-0">
          <span className="block truncate">{row.company}</span>
          <span className="block truncate text-xs font-normal text-neutral-500 dark:text-neutral-400">
            {row.owner}
          </span>
        </span>
      </div>
    ),
  },
  {
    id: 'plan',
    header: 'Plan',
    sortable: true,
    value: (row) => row.plan,
    cell: (row) => (
      <span className="inline-flex rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700 ring-1 ring-inset ring-neutral-500/15 dark:bg-neutral-100/10 dark:text-neutral-300 dark:ring-white/15">
        {row.plan}
      </span>
    ),
  },
  {
    id: 'mrr',
    header: 'MRR',
    sortable: true,
    numeric: true,
    value: (row) => row.mrr,
    formatTotal: (sum) => money.format(sum),
    cell: (row) => (
      <span className="font-medium text-neutral-900 dark:text-neutral-100">
        {money.format(row.mrr)}
      </span>
    ),
  },
  {
    id: 'risk',
    header: 'Churn risk',
    sortable: true,
    hideBelow: 'sm',
    value: (row) => RISK_RANK[row.risk],
    cell: (row) => (
      <span
        className={`inline-flex items-center gap-1.5 font-medium capitalize ${RISK_STYLE[row.risk]}`}
      >
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        {row.risk}
      </span>
    ),
  },
  { id: 'since', header: 'Since', hideBelow: 'lg', value: (row) => row.since },
];

export function CustomersTable({
  variant = 'Comfortable',
}: {
  variant?: 'Comfortable' | 'Compact';
}) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <DataTable
        data={CUSTOMERS}
        columns={columns}
        rowId={(row) => row.id}
        rowLabel={(row) => row.company}
        caption="Customers ranked by monthly recurring revenue, with plan and churn risk."
        density={variant === 'Compact' ? 'compact' : 'default'}
        title="Customers"
        quickFilter={{ columnId: 'plan', label: 'Filter by plan', getValue: (row) => row.plan }}
        totals={['mrr']}
        defaultSort={{ columnId: 'mrr', direction: 'desc' }}
      />
    </div>
  );
}
