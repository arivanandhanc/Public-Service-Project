import React from 'react';
import { cn } from '@/lib/cn';

export function Card({
  children,
  className,
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  return <Tag className={cn('surface rounded-xl2 p-5 sm:p-6', className)}>{children}</Tag>;
}

export function SectionHeading({
  title,
  subtitle,
  id,
}: {
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <div className="mb-6">
      <h2 id={id} className="text-2xl sm:text-3xl font-bold tracking-tight">
        {title}
      </h2>
      {subtitle && <p className="text-muted mt-2 text-lg max-w-2xl">{subtitle}</p>}
    </div>
  );
}
