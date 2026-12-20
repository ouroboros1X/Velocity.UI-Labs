"use client";
import { DnsRecordsBlock } from '@/components/velocity/library/blocks/tables/dns-records-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <DnsRecordsBlock variant={variant as 'Zone' | 'Compact'} />;
export default function Demo({ variant = "Zone" }: { variant?: string }) { return renderDemo(variant) }
