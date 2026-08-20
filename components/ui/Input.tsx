import type { InputHTMLAttributes } from 'react';
type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
  counter?: string;
};
export default function Input({
  label,
  error,
  hint,
  counter,
  id,
  ...props
}: Props) {
  return (
    <div className='space-y-2'>
      <div className='flex items-center justify-between'>
        <label
          htmlFor={id}
          className='block text-sm font-semibold text-white/90'
        >
          {label}
        </label>
        {counter && <span className='text-xs text-white/35'>{counter}</span>}
      </div>
      <input
        id={id}
        className={`input-base ${error ? 'input-error' : ''}`}
        aria-invalid={!!error}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} role='alert' className='text-sm text-[#ff6a7d]'>
          {error}
        </p>
      ) : hint ? (
        <p className='text-xs text-[#8e899d]'>{hint}</p>
      ) : null}
    </div>
  );
}
