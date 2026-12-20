"use client";
import { DockerComposeBlock } from '@/components/velocity/library/blocks/ai-assistants/docker-compose-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <DockerComposeBlock variant={variant as 'Stack' | 'Yaml'} />;
export default function Demo({ variant = "Stack" }: { variant?: string }) { return renderDemo(variant) }
