import { ChevronLeft } from 'lucide-react';
const labels = ['Email', 'Verify', 'Profile', 'Details'];
export default function WizardHeader({
  step,
  onBack,
}: {
  step: number;
  onBack: () => void;
}) {
  return (
    <div className='mb-8'>
      <button
        onClick={onBack}
        className='mb-5 inline-flex items-center gap-1 text-sm font-semibold text-white/55 hover:text-white'
      >
        <ChevronLeft size={16} />
        Back
      </button>
      <div className='mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-[.16em] text-white/40'>
        <span>Step {step} of 4</span>
        <span>{labels[step - 1]}</span>
      </div>
      <div className='h-1.5 overflow-hidden rounded-full bg-white/10'>
        <div
          className='h-full rounded-full bg-gradient-to-r from-[#ff3e8d] to-[#765cff] transition-all duration-500'
          style={{ width: `${step * 25}%` }}
        />
      </div>
    </div>
  );
}
