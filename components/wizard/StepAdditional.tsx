import { ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { additionalSchema } from '@/lib/validation';
import { locations } from '@/data/locations';
import type { SignupData } from '@/types/signup';
import Spinner from '@/components/ui/Spinner';
export default function StepAdditional({
  data,
  onSubmit,
}: {
  data: SignupData;
  onSubmit: (v: Pick<SignupData, 'state' | 'city'>) => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(additionalSchema),
    mode: 'onChange',
    defaultValues: { state: data.state, city: data.city },
  });
  const state = watch('state'),
    cities = state ? (locations[state] ?? []) : [];
  return (
    <form className='step-enter space-y-6' onSubmit={handleSubmit(onSubmit)}>
      <div>
        <div className='mb-3 text-xs font-bold uppercase tracking-[.2em] text-pink-300'>
          Find your scene
        </div>
        <h2 className='text-3xl font-extrabold sm:text-4xl'>
          Where are you based?
        </h2>
        <p className='mt-3 text-sm leading-6 text-[#aaa5b8]'>
          Choose your location so we can personalize your experience.
        </p>
      </div>
      <div className='space-y-2'>
        <label htmlFor='state' className='block text-sm font-semibold'>
          State
        </label>
        <select
          id='state'
          className={`input-base ${errors.state ? 'input-error' : ''}`}
          {...register('state', {
            onChange: () => setValue('city', '', { shouldValidate: true }),
          })}
        >
          <option value=''>Select your state</option>
          {Object.keys(locations).map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        {errors.state && (
          <p className='text-sm text-[#ff6a7d]'>{errors.state.message}</p>
        )}
      </div>
      <div className='space-y-2'>
        <label htmlFor='city' className='block text-sm font-semibold'>
          City
        </label>
        <select
          id='city'
          disabled={!state}
          className={`input-base ${errors.city ? 'input-error' : ''}`}
          {...register('city')}
        >
          <option value=''>
            {state ? 'Select your city' : 'Select a state first'}
          </option>
          {cities.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        {errors.city && (
          <p className='text-sm text-[#ff6a7d]'>{errors.city.message}</p>
        )}
      </div>
      <div className='rounded-2xl border border-white/8 bg-white/4 p-4 text-sm leading-6 text-white/50'>
        Your location helps surface relevant people, parties and hangouts
        nearby.
      </div>
      <button
        disabled={!isValid || isSubmitting}
        className='primary-btn flex items-center justify-center gap-2'
      >
        {isSubmitting ? (
          <>
            <Spinner />
            Creating profile...
          </>
        ) : (
          'Complete profile'
        )}{' '}
        {!isSubmitting && <ArrowRight size={18} />}
      </button>
    </form>
  );
}
