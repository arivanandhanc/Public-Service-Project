import type { Metadata } from 'next';
import { GrievanceFlow } from '@/features/grievance/GrievanceFlow';
import { CATEGORY_KEYS } from '@/config/categories';
import type { CategoryKey } from '@/types';

export const metadata: Metadata = {
  title: 'Explain your problem',
  description: 'Answer a few simple questions to prepare your grievance.',
};

export default function FormPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const raw = searchParams.category;
  const initialCategory = (
    raw && CATEGORY_KEYS.includes(raw as CategoryKey) ? raw : 'unknown'
  ) as CategoryKey;
  return <GrievanceFlow mode="form" initialCategory={initialCategory} />;
}
