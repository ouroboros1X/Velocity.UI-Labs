// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';

import * as React from 'react';
import { DataTable, type DataTableColumn } from "../../../../spectrumui/data-table.js";

type Status = 'ready' | 'building' | 'failed';

interface Deployment {
  id: string;
  message: string;
  sha: string;
  env: 'Production' | 'Preview';
  status: Status;
  branch: string;
  duration: string;
  age: string;
  author: string;
  avatar: string;
}

const DEPLOYMENTS: Deployment[] = [
  {
    id: 'd1',
    message: 'fix: debounce search input on the audit view',
    sha: 'a41f20c',
    env: 'Production',
    status: 'ready',
    branch: 'main',
    duration: '42s',
    age: '6m',
    author: 'Freya',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(37%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(37%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(37%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
  },
  {
    id: 'd2',
    message: 'feat: nightly usage rollups',
    sha: '8c92be1',
    env: 'Preview',
    status: 'building',
    branch: 'feat/rollups',
    duration: '—',
    age: '11m',
    author: 'Mateo',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(111%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(111%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(111%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
  },
  {
    id: 'd3',
    message: 'chore: bump motion to 12.24',
    sha: 'f03d777',
    env: 'Preview',
    status: 'ready',
    branch: 'chore/deps',
    duration: '38s',
    age: '54m',
    author: 'Aiko',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(222%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(222%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(222%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
  },
  {
    id: 'd4',
    message: 'feat: SSO domain enforcement',
    sha: '2b6a90d',
    env: 'Preview',
    status: 'failed',
    branch: 'feat/sso-enforce',
    duration: '1m 12s',
    age: '2h',
    author: 'Jonas',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(333%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(333%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(333%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
  },
  {
    id: 'd5',
    message: 'fix: hydrate locale before first paint',
    sha: 'c7e5514',
    env: 'Production',
    status: 'ready',
    branch: 'main',
    duration: '45s',
    age: '5h',
    author: 'Zara',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(84%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(84%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(84%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
  },
  {
    id: 'd6',
    message: 'docs: webhook retry policy',
    sha: '90aa3f2',
    env: 'Preview',
    status: 'ready',
    branch: 'docs/webhooks',
    duration: '31s',
    age: '8h',
    author: 'Nils',
    avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(121%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(121%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(121%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
  },
];

const STATUS_META: Record<Status, { label: string; className: string }> = {
  ready: { label: 'Ready', className: 'text-emerald-700 dark:text-emerald-300' },
  building: { label: 'Building', className: 'text-amber-700 dark:text-amber-300' },
  failed: { label: 'Failed', className: 'text-rose-700 dark:text-rose-300' },
};

const columns: DataTableColumn<Deployment>[] = [
  {
    id: 'message',
    header: 'Deployment',
    sortable: true,
    value: (row) => row.message,
    cell: (row) => (
      <span className="block min-w-0 max-w-72">
        <span className="block truncate">{row.message}</span>
        <span className="block font-mono text-xs font-normal text-neutral-500 dark:text-neutral-400">
          {row.sha}
        </span>
      </span>
    ),
  },
  {
    id: 'status',
    header: 'Status',
    sortable: true,
    value: (row) => row.status,
    cell: (row) => (
      <span
        className={`inline-flex items-center gap-1.5 font-medium ${STATUS_META[row.status].className}`}
      >
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full bg-current ${row.status === 'building' ? 'animate-pulse motion-reduce:animate-none' : ''}`}
        />
        {STATUS_META[row.status].label}
      </span>
    ),
  },
  {
    id: 'env',
    header: 'Environment',
    sortable: true,
    hideBelow: 'sm',
    value: (row) => row.env,
    cell: (row) => (
      <span className="inline-flex rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700 ring-1 ring-inset ring-neutral-500/15 dark:bg-neutral-100/10 dark:text-neutral-300 dark:ring-white/15">
        {row.env}
      </span>
    ),
  },
  {
    id: 'branch',
    header: 'Branch',
    hideBelow: 'lg',
    value: (row) => row.branch,
    cell: (row) => <span className="font-mono text-xs">{row.branch}</span>,
  },
  {
    id: 'duration',
    header: 'Duration',
    numeric: true,
    hideBelow: 'md',
    value: (row) => row.duration,
  },
  {
    id: 'age',
    header: 'Age',
    numeric: true,
    value: (row) => row.age,
    cell: (row) => (
      <span className="flex items-center justify-end gap-2">
        <span className="tabular-nums">{row.age}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={row.avatar}
          alt={`Deployed by ${row.author}`}
          loading="lazy"
          width={20}
          height={20}
          className="size-5 shrink-0 rounded-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
      </span>
    ),
  },
];

export function DeploymentsTable({
  variant = 'Comfortable',
}: {
  variant?: 'Comfortable' | 'Compact';
}) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <DataTable
        data={DEPLOYMENTS}
        columns={columns}
        rowId={(row) => row.id}
        rowLabel={(row) => `deployment ${row.sha}`}
        caption="Recent deployments with build status, environment and age."
        density={variant === 'Compact' ? 'compact' : 'default'}
        title="Deployments"
        quickFilter={{
          columnId: 'env',
          label: 'Filter by environment',
          getValue: (row) => row.env,
        }}
      />
    </div>
  );
}
