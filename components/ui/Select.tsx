import type { SelectHTMLAttributes } from 'react';
type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
};
export default function Select({
  label,
  error,
  id,
  children,
  ...props
}: Props) {
  return (
    <div className='space-y-2'>
      <label htmlFor={id} className='block text-sm font-semibold'>
        {label}
      </label>
      <select
        id={id}
        className={`input-base ${error ? 'input-error' : ''}`}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p role='alert' className='text-sm text-[#ff6a7d]'>
          {error}
        </p>
      )}
    </div>
  );
}
