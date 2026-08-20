import { ArrowRight, ChevronLeft } from 'lucide-react';
export default function TermsPage({
  accepted,
  setAccepted,
  onBack,
  onContinue,
}: {
  accepted: boolean;
  setAccepted: (v: boolean) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  return (
    <section className='page flex items-center justify-center'>
      <div className='glass w-full max-w-xl rounded-[30px] p-6 sm:p-9'>
        <button
          onClick={onBack}
          className='mb-7 inline-flex items-center gap-1 text-sm font-semibold text-white/60 hover:text-white'
        >
          <ChevronLeft size={17} />
          Back
        </button>
        <div className='mb-2 text-xs font-bold uppercase tracking-[.2em] text-pink-300'>
          Before you join
        </div>
        <h2 className='text-3xl font-extrabold'>Good vibes start here.</h2>
        <p className='mt-3 text-sm leading-6 text-[#aaa5b8]'>
          A few simple community rules keep Extroverts welcoming and fun.
        </p>
        <div className='mt-6 space-y-3'>
          {[
            [
              'Be respectful',
              'Treat people with respect. No harassment or discrimination.',
            ],
            [
              'Be authentic',
              "Don't impersonate people or intentionally mislead others.",
            ],
            [
              'Stay safe',
              'Protect your personal information and use good judgment offline.',
            ],
            [
              '18+ community',
              'This experience is intended for adults aged 18 and above.',
            ],
          ].map(([a, b]) => (
            <div
              key={a}
              className='rounded-2xl border border-white/8 bg-white/4 p-4'
            >
              <div className='font-bold'>✓ {a}</div>
              <div className='mt-1 text-sm leading-6 text-white/50'>{b}</div>
            </div>
          ))}
        </div>
        <label className='mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-white/8 bg-white/4 p-4'>
          <input
            type='checkbox'
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className='mt-1 h-4 w-4 accent-pink-500'
          />
          <span className='text-sm leading-6 text-white/75'>
            I agree to the Terms & Conditions and Community Guidelines.
          </span>
        </label>
        <button
          onClick={onContinue}
          disabled={!accepted}
          className='primary-btn mt-5 flex items-center justify-center gap-2'
        >
          Continue <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
