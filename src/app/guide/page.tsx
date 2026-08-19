import type { Metadata } from 'next';
import { CpgramsTool } from '@/features/guide/CpgramsTool';

export const metadata: Metadata = {
  title: 'Is CPGRAMS right for me?',
  description:
    'Answer a few simple questions to understand whether CPGRAMS or another authority is the right channel for your grievance.',
};

export default function GuidePage() {
  return <CpgramsTool />;
}
