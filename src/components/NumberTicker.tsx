import { motion, AnimatePresence } from 'motion/react';
import { getMilestone } from '../constants';
import { useMemo } from 'react';

interface NumberTickerProps {
  value: number;
}

export default function NumberTicker({ value }: NumberTickerProps) {
  const milestone = getMilestone(value);
  
  // Split number into digits for individual animation if desired, 
  // but the user asked for "Slot machine rolling upward" for the whole number or increments.
  // Actually, SlideIn/SlideOut for the whole count is smoother for large numbers.
  
  return (
    <div className="relative h-[200px] flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={value}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 30,
            mass: 1 
          }}
          className="font-display font-black text-[140px] md:text-[200px] lg:text-[280px] tracking-tighter tabular-nums select-none"
          style={{ 
            color: milestone.text,
            textShadow: `0 0 60px ${milestone.text}22`
          }}
        >
          {value.toLocaleString()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
