'use client';
import { useState } from 'react';
import { Toaster, toast } from 'sonner';
import LandingPage from './landing/LandingPage';
import TermsPage from './terms/TermsPage';
import SignupWizard from './wizard/SignupWizard';

export default function SignupExperience() {
  const [screen, setScreen] = useState<'landing' | 'terms' | 'wizard'>(
    'landing',
  );
  const [accepted, setAccepted] = useState(false);
  return (
    <main className='app-shell'>
      <Toaster theme='dark' richColors position='top-center' />
      {screen === 'landing' && (
        <LandingPage onStart={() => setScreen('terms')} />
      )}
      {screen === 'terms' && (
        <TermsPage
          accepted={accepted}
          setAccepted={setAccepted}
          onBack={() => setScreen('landing')}
          onContinue={() => {
            if (!accepted) {
              toast.error('Please accept the terms to continue.');
              return;
            }
            setScreen('wizard');
          }}
        />
      )}
      {screen === 'wizard' && (
        <SignupWizard onExit={() => setScreen('terms')} />
      )}
    </main>
  );
}
