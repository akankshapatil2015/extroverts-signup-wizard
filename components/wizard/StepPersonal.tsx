'use client';

import { ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { personalSchema } from '@/lib/validation';
import type { SignupData } from '@/types/signup';

import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Spinner from '@/components/ui/Spinner';

type PersonalForm = {
  name: string;
  age: string;
  phone: string;
  pronouns: string;
  bio?: string;
};

type Props = {
  data: SignupData;

  onContinue: (
    value: Pick<SignupData, 'name' | 'age' | 'phone' | 'pronouns' | 'bio'>,
  ) => void | Promise<void>;
};

export default function StepPersonal({ data, onContinue }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<PersonalForm>({
    resolver: zodResolver(personalSchema),
    mode: 'onChange',

    defaultValues: {
      name: data.name,
      age: data.age,
      phone: data.phone,
      pronouns: data.pronouns,
      bio: data.bio,
    },
  });

  const submitForm = (values: PersonalForm) => {
    onContinue({
      name: values.name,
      age: values.age,
      phone: values.phone,
      pronouns: values.pronouns,

      // SignupData expects bio to always be a string.
      // The form allows it to be optional.
      bio: values.bio ?? '',
    });
  };

  return (
    <form onSubmit={handleSubmit(submitForm)} className='step-enter space-y-6'>
      {/* Header */}
      <div>
        <div className='mb-3 text-xs font-bold uppercase tracking-[.2em] text-pink-300'>
          Tell us about you
        </div>

        <h2 className='text-3xl font-extrabold sm:text-4xl'>
          Let&apos;s get to know you
        </h2>

        <p className='mt-3 text-sm leading-6 text-[#aaa5b8]'>
          Add a few details so people can get to know the real you.
        </p>
      </div>

      {/* Name */}
      <Input
        label='Name'
        placeholder='Your name'
        error={errors.name?.message}
        {...register('name')}
      />

      {/* Age + Phone */}
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
        <Input
          label='Age'
          type='number'
          inputMode='numeric'
          placeholder='18'
          error={errors.age?.message}
          {...register('age')}
        />

        <Input
          label='Phone number'
          type='tel'
          inputMode='numeric'
          placeholder='10 digit number'
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      {/* Pronouns */}
      <Select
        label='Pronouns'
        id='pronouns'
        error={errors.pronouns?.message}
        {...register('pronouns')}
      >
        <option value=''>Select pronouns</option>

        <option value='she/her'>She / Her</option>

        <option value='he/him'>He / Him</option>

        <option value='they/them'>They / Them</option>

        <option value='other'>Other</option>

        <option value='prefer-not-to-say'>Prefer not to say</option>
      </Select>

      {/* Bio */}
      <div>
        <label
          htmlFor='bio'
          className='mb-2 block text-sm font-semibold text-white/90'
        >
          Bio <span className='text-white/30'>(optional)</span>
        </label>

        <textarea
          id='bio'
          rows={4}
          maxLength={200}
          placeholder='Tell us something about yourself...'
          className={`input-base resize-none ${
            errors.bio ? 'input-error' : ''
          }`}
          {...register('bio')}
        />

        <div className='mt-2 flex justify-between'>
          <div>
            {errors.bio && (
              <p role='alert' className='text-sm text-[#ff6a7d]'>
                {errors.bio.message}
              </p>
            )}
          </div>

          <span className='text-xs text-white/35'>200 characters max</span>
        </div>
      </div>

      {/* Continue */}
      <button
        type='submit'
        disabled={!isValid || isSubmitting}
        className='primary-btn flex items-center justify-center gap-2'
      >
        {isSubmitting ? (
          <>
            <Spinner />
            Saving...
          </>
        ) : (
          <>
            Continue
            <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}
