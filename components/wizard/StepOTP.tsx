import { ArrowRight, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Spinner from '@/components/ui/Spinner';
export default function StepOTP({
  email,
  onVerify,
  onResend,
  onBack,
}: {
  email: string;
  onVerify: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  onBack: () => void;
}) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''));
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(30);
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  useEffect(() => {
    refs.current[0]?.focus();
  }, []);
  useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setInterval(() => setCountdown((v) => v - 1), 1000);
    return () => window.clearInterval(t);
  }, [countdown]);
  const verify = async (next = digits) => {
    const otp = next.join('');
    if (otp.length !== 6) {
      setError('Enter the 6-digit verification code.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await onVerify(otp);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };
  const setDigit = (i: number, v: string) => {
    const clean = v.replace(/\D/g, '').slice(-1),
      next = [...digits];
    next[i] = clean;
    setDigits(next);
    setError('');
    if (clean && i < 5) refs.current[i + 1]?.focus();
    if (clean && i === 5) void verify(next);
  };
  const paste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const p = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!p) return;
    const next = Array(6).fill('');
    p.split('').forEach((c, i) => (next[i] = c));
    setDigits(next);
    refs.current[Math.min(p.length, 6) - 1]?.focus();
    if (p.length === 6) void verify(next);
  };
  const resend = async () => {
    setResending(true);
    setError('');
    try {
      await onResend();
      setCountdown(30);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to resend code.');
    } finally {
      setResending(false);
    }
  };
  return (
    <div className='step-enter space-y-7'>
      <div>
        <div className='mb-3 text-xs font-bold uppercase tracking-[.2em] text-pink-300'>
          Almost there
        </div>
        <h2 className='text-3xl font-extrabold sm:text-4xl'>
          Verify your email.
        </h2>
        <p className='mt-3 text-sm leading-6 text-[#aaa5b8]'>
          We sent a 6-digit code to{' '}
          <strong className='text-white'>{email}</strong>.
        </p>
      </div>
      <div className='flex justify-between gap-2'>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className='otp-input'
            value={d}
            maxLength={1}
            inputMode='numeric'
            aria-label={`OTP digit ${i + 1}`}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !digits[i] && i > 0)
                refs.current[i - 1]?.focus();
            }}
            onPaste={paste}
          />
        ))}
      </div>
      {error && (
        <div
          role='alert'
          className='rounded-2xl border border-red-400/20 bg-red-400/8 px-4 py-3 text-center text-sm text-red-200'
        >
          ⚠ {error}
        </div>
      )}
      <button
        type='button'
        onClick={() => verify()}
        disabled={loading}
        className='primary-btn flex items-center justify-center gap-2'
      >
        {loading ? (
          <>
            <Spinner />
            Verifying...
          </>
        ) : (
          <>
            Verify <ArrowRight size={18} />
          </>
        )}
      </button>
      <div className='text-center'>
        {countdown > 0 ? (
          <p className='text-sm text-[#8e899d]'>Resend code in {countdown}s</p>
        ) : (
          <button
            type='button'
            onClick={resend}
            disabled={resending}
            className='inline-flex items-center gap-2 text-sm font-semibold text-pink-300'
          >
            {resending ? (
              <>
                <Spinner />
                Sending...
              </>
            ) : (
              <>
                <RotateCcw size={15} />
                Resend code
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
