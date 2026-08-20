import type { ButtonHTMLAttributes } from 'react';
export default function Button({
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className='primary-btn' {...props}>
      {children}
    </button>
  );
}
