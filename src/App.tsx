import { useState, useEffect, useRef, useCallback } from 'react';
import Atmosphere from './components/Atmosphere';
import NumberTicker from './components/NumberTicker';
import ProgressRing from './components/ProgressRing';
import SettingsDrawer from './components/SettingsDrawer';
import Onboarding from './components/Onboarding';
import { useStepCounter } from './hooks/useStepCounter';
import { useAdManager, AdOverlay } from './components/AdManager';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

export default function App() {
  const { steps, addStep, resetSteps } = useStepCounter();
  const { isAdVisible, showInterstitial, closeAd } = useAdManager();
  
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('stepOne_doneOnboarding');
  });
  
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  const handleOnboardingComplete = useCallback(() => {
    localStorage.setItem('stepOne_doneOnboarding', 'true');
    // Attempt show ad after onboarding
    const adShown = showInterstitial();
    if (!adShown) {
      setShowOnboarding(false);
    }
  }, [showInterstitial]);

  const handleAdDismiss = useCallback(() => {
    closeAd();
    setShowOnboarding(false);
  }, [closeAd]);

  // Long press handler
  const handleStart = useCallback(() => {
    longPressTimer.current = setTimeout(() => {
      setIsDrawerOpen(true);
      if (window.navigator.vibrate) window.navigator.vibrate(20);
    }, 800);
  }, []);

  const handleEnd = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
  }, []);

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden select-none touch-none bg-black"
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
    >
      <Atmosphere steps={steps} />
      
      <main className="relative z-20 flex flex-col items-center justify-center w-full h-full">
        <ProgressRing steps={steps} dailyGoal={10000} />
        
        <div className="relative group cursor-pointer" onClick={() => addStep()}>
          <NumberTicker value={steps} />
          
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-20 transition-opacity text-[10px] uppercase tracking-[0.4em] font-medium whitespace-nowrap pointer-events-none">
            Tap to simulate step
          </div>
        </div>

        <div className="absolute bottom-12 left-0 right-0 flex justify-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-10 h-1 rounded-full bg-white/40"
          />
        </div>
      </main>

      <AnimatePresence>
        {showOnboarding && (
          <Onboarding onComplete={handleOnboardingComplete} />
        )}
        {isAdVisible && !isPremium && (
          <AdOverlay onDismiss={handleAdDismiss} />
        )}
      </AnimatePresence>

      <SettingsDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)}
        steps={steps}
        onReset={resetSteps}
        isPremium={isPremium}
        userEmail={user?.email || null}
      />

      {/* Special Milestone Celebration for 5000+ */}
      <AnimatePresence>
        {steps === 5000 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none bg-yellow-500/10 flex items-center justify-center"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 2, times: [0, 0.5, 1] }}
              className="text-yellow-400 font-display font-black text-4xl uppercase tracking-widest"
            >
              Goal Reached
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
