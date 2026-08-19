import React from 'react';
import { cn } from '@/lib/cn';

const inputBase =
  'mt-2 w-full rounded-xl2 border-2 border-[var(--border)] p-4 text-lg bg-white focus-visible:outline-none';

export function TextField({
  label,
  hint,
  id,
  className,
  ...props
}: {
  label: string;
  hint?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-lg font-semibold">
        {label}
      </label>
      {hint && <p className="text-muted text-sm mt-1">{hint}</p>}
      <input id={id} className={inputBase} {...props} />
    </div>
  );
}

export function TextArea({
  label,
  hint,
  id,
  className,
  ...props
}: {
  label: string;
  hint?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-lg font-semibold">
        {label}
      </label>
      {hint && <p className="text-muted text-sm mt-1">{hint}</p>}
      <textarea id={id} className={cn(inputBase, 'min-h-[140px]')} {...props} />
    </div>
  );
}

export function SelectField({
  label,
  hint,
  id,
  className,
  children,
  ...props
}: {
  label: string;
  hint?: string;
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-lg font-semibold">
        {label}
      </label>
      {hint && <p className="text-muted text-sm mt-1">{hint}</p>}
      <select id={id} className={cn(inputBase, 'appearance-none')} {...props}>
        {children}
      </select>
    </div>
  );
}
