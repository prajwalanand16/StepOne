import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (step === 1) {
      const timer = setTimeout(() => setStep(2), 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 z-[100] bg-black text-white flex items-center justify-center">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="splash"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center"
          >
            <h1 className="font-display font-black text-6xl tracking-tighter mb-2 italic">StepOne</h1>
            <p className="text-white/40 tracking-[0.3em] font-light uppercase text-xs">Just walk.</p>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="permission"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-md px-10 text-center"
          >
            <div className="mb-8 w-20 h-20 bg-white/5 rounded-3xl mx-auto flex items-center justify-center ring-1 ring-white/10">
               <div className="w-10 h-10 border-2 border-white/40 rounded-full border-t-white animate-spin" />
            </div>
            <h2 className="text-2xl font-bold mb-4 font-display">Activity Access</h2>
            <p className="text-white/60 mb-10 leading-relaxed">
              StepOne needs to access your motion sensors to count your steps and help you reach your goals.
            </p>
            <div className="space-y-4">
              <button 
                onClick={() => setStep(3)}
                className="w-full py-5 bg-white text-black font-black rounded-2xl hover:scale-[0.98] transition-transform"
              >
                Allow Access
              </button>
              <button 
                onClick={() => setStep(3)}
                className="text-white/40 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
              >
                Skip for now
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="signin"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-md px-10 text-center"
          >
             <div className="mb-8 w-20 h-20 bg-blue-500/10 rounded-full mx-auto flex items-center justify-center">
               <svg className="w-10 h-10 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
            </div>
            <h2 className="text-2xl font-bold mb-4 font-display">Save Your Progress</h2>
            <p className="text-white/60 mb-10 leading-relaxed">
              Sign in to sync your steps across devices and preserve your history.
            </p>
            <div className="space-y-4">
              <button 
                onClick={onComplete}
                className="w-full py-5 bg-white text-black font-black rounded-2xl hover:scale-[0.98] transition-transform flex items-center justify-center gap-3"
              >
                Sign in with Google
              </button>
              <button 
                onClick={onComplete}
                className="text-white/40 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
              >
                Continue without account
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
