const labels = ['Email', 'Verify', 'Profile', 'Details'];

export default function ProgressBar({ step }: { step: number }) {
  return (
    <div className='mb-8'>
      <div className='mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[.18em] text-white/45'>
        <span>Step {step} of 4</span>
        <span>{labels[step - 1]}</span>
      </div>
      <div className='h-1.5 overflow-hidden rounded-full bg-white/10'>
        <div
          className='h-full rounded-full bg-gradient-to-r from-[#ff3e8d] to-[#7b61ff] transition-all duration-500'
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>
    </div>
  );
}
