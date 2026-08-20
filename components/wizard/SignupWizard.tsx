'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import { requestOtp, submitProfile, verifyOtp } from '@/lib/mockApi';

import type { SignupData } from '@/types/signup';
import { emptySignupData } from '@/types/signup';

import WizardHeader from './WizardHeader';
import StepEmail from './StepEmail';
import StepOTP from './StepOTP';
import StepPersonal from './StepPersonal';
import StepAdditional from './StepAdditional';
import SuccessScreen from './SuccessScreen';

export default function SignupWizard({ onExit }: { onExit: () => void }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<SignupData>(emptySignupData);

  // STEP 1 → Send OTP
  const sendOtp = async (email: string) => {
    try {
      await requestOtp(email);

      setData((current) => ({
        ...current,
        email,
      }));

      setStep(2);

      toast.success('Verification code sent.');
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to send verification code.',
      );

      throw error;
    }
  };

  // STEP 2 → Verify OTP
  const verify = async (otp: string) => {
    try {
      await verifyOtp(otp);

      setStep(3);

      toast.success('Email verified.');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Invalid verification code.',
      );

      throw error;
    }
  };

  // STEP 2 → Resend OTP
  const resend = async () => {
    try {
      await requestOtp(data.email);

      toast.success('A new verification code was sent.');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Unable to resend code.',
      );

      throw error;
    }
  };

  // STEP 3 → Personal details
  const personal = (
    values: Pick<SignupData, 'name' | 'age' | 'phone' | 'pronouns' | 'bio'>,
  ) => {
    setData((current) => ({
      ...current,
      ...values,
      // Make sure optional bio is always stored as a string
      bio: values.bio ?? '',
    }));

    setStep(4);
  };

  // STEP 4 → State + City + Submit
  const additional = async (values: Pick<SignupData, 'state' | 'city'>) => {
    const nextData: SignupData = {
      ...data,
      ...values,
    };

    try {
      await submitProfile(nextData);

      setData(nextData);
      setStep(5);

      toast.success('Profile created successfully!');
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to create your profile.',
      );

      throw error;
    }
  };

  // Back navigation
  const back = () => {
    if (step === 1) {
      onExit();
      return;
    }

    setStep((currentStep) => Math.max(1, currentStep - 1));
  };

  // Restart signup
  const restart = () => {
    setData(emptySignupData);
    setStep(1);
  };

  return (
    <section className='page flex items-center justify-center'>
      <div className='glass w-full max-w-xl rounded-[28px] p-6 sm:p-9'>
        {/* Wizard header */}
        {step <= 4 && <WizardHeader step={step} onBack={back} />}

        {/* STEP 1 — EMAIL */}
        {step === 1 && <StepEmail data={data} onContinue={sendOtp} />}

        {/* STEP 2 — OTP */}
        {step === 2 && (
          <StepOTP
            email={data.email}
            onVerify={verify}
            onResend={resend}
            onBack={back}
          />
        )}

        {/* STEP 3 — PERSONAL DETAILS */}
        {step === 3 && <StepPersonal data={data} onContinue={personal} />}

        {/* STEP 4 — LOCATION */}
        {step === 4 && <StepAdditional data={data} onSubmit={additional} />}

        {/* STEP 5 — SUCCESS */}
        {step === 5 && <SuccessScreen name={data.name} onRestart={restart} />}
      </div>
    </section>
  );
}
