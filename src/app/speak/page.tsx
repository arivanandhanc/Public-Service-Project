import type { Metadata } from 'next';
import { GrievanceFlow } from '@/features/grievance/GrievanceFlow';

export const metadata: Metadata = {
  title: 'Speak your problem',
  description: 'Tell us your grievance by speaking in your own language.',
};

export default function SpeakPage() {
  return <GrievanceFlow mode="speak" />;
}
