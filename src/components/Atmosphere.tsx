import { motion, AnimatePresence } from 'motion/react';
import { getMilestone } from '../constants';
import { useEffect, useState, useRef } from 'react';

interface AtmosphereProps {
  steps: number;
}

export default function Atmosphere({ steps }: AtmosphereProps) {
  const milestone = getMilestone(steps);
  const [prevBg, setPrevBg] = useState(milestone.bg);
  const [currentBg, setCurrentBg] = useState(milestone.bg);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (milestone.bg !== currentBg) {
      setPrevBg(currentBg);
      setCurrentBg(milestone.bg);
      setIsAnimating(true);
      
      // Trigger haptic if on mobile (simulated)
      if (window.navigator.vibrate) {
        window.navigator.vibrate(40);
      }
    }
  }, [milestone.bg, currentBg]);

  return (
    <div 
      className="fixed inset-0 pointer-events-none transition-colors duration-1000 overflow-hidden"
      style={{ backgroundColor: prevBg }}
    >
      <AnimatePresence 
        onExitComplete={() => setIsAnimating(false)}
      >
        {isAnimating && (
          <motion.div
            key={currentBg}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 aspect-square w-[100vmax] rounded-full"
            style={{ backgroundColor: currentBg }}
          />
        )}
      </AnimatePresence>
      <div 
        className="absolute inset-0 z-10" 
        style={{ 
          background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 70%)`,
          backgroundColor: isAnimating ? 'transparent' : currentBg,
          transition: 'background-color 0s'
        }} 
      />
    </div>
  );
}
