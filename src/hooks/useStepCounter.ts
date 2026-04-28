import { useState, useEffect, useRef } from 'react';

/**
 * A custom hook to track steps using the browser's Motion API.
 * Note: This is highly experimental and often requires user permission 
 * or specific browser support. 
 * For this luxury demo, we'll keep it simple: 
 * we'll use a simulated step increment on desktop, 
 * and attempt real motion detection on mobile.
 */
export function useStepCounter() {
  const [steps, setSteps] = useState(() => {
    const saved = localStorage.getItem('stepOne_steps');
    return saved ? parseInt(saved, 10) : 0;
  });

  const lastUpdate = useRef(Date.now());
  const threshold = 12; // Simple magnitude threshold for "step"
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    localStorage.setItem('stepOne_steps', steps.toString());
  }, [steps]);

  useEffect(() => {
    // Attempt to use device motion for real step detection
    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc) return;

      const magnitude = Math.sqrt(
        (acc.x || 0) ** 2 + (acc.y || 0) ** 2 + (acc.z || 0) ** 2
      );

      // Very naive step detection
      if (magnitude > threshold && Date.now() - lastUpdate.current > 300) {
        setSteps(prev => prev + 1);
        lastUpdate.current = Date.now();
      }
    };

    if (window.DeviceMotionEvent) {
      setIsSupported(true);
      window.addEventListener('devicemotion', handleMotion);
    }

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, []);

  const addStep = () => setSteps(prev => prev + 1);
  const resetSteps = () => setSteps(0);

  return { steps, addStep, resetSteps, isSupported };
}
