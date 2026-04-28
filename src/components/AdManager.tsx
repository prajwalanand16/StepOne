import { useState, useEffect, useCallback } from 'react';

/**
 * Simulates Google AdMob Interstitial.
 */
export function useAdManager() {
  const [isAdVisible, setIsAdVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading an ad
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const showInterstitial = useCallback(() => {
    if (isLoaded) {
      setIsAdVisible(true);
      return true;
    }
    return false;
  }, [isLoaded]);

  const closeAd = useCallback(() => {
    setIsAdVisible(false);
  }, []);

  return { isAdVisible, isLoaded, showInterstitial, closeAd };
}

export function AdOverlay({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center p-10 text-black">
      <button 
        onClick={onDismiss}
        className="absolute top-10 right-10 text-gray-400 p-2 hover:text-black transition-colors"
      >
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
      
      <div className="text-[10px] text-gray-300 uppercase tracking-widest mb-10 font-bold">Advertisement</div>
      
      <div className="w-full aspect-[9/16] max-w-[300px] bg-gray-100 rounded-3xl mb-10 flex flex-col items-center justify-center text-center p-8">
        <div className="w-16 h-16 bg-blue-500 rounded-2xl mb-4" />
        <h3 className="font-bold text-xl mb-2">StepOne Pro</h3>
        <p className="text-gray-500 text-sm mb-8">Go beyond the local counts. Sync, track, and support the vision for just $1.</p>
        <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-bold">Upgrade Now</button>
      </div>
      
      <p className="text-gray-400 text-xs text-center px-10">This is a simulated interstitial ad for the StepOne app experience.</p>
    </div>
  );
}
