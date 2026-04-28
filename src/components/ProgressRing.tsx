import { motion } from 'motion/react';
import { getMilestone } from '../constants';

interface ProgressRingProps {
  steps: number;
  dailyGoal: number;
}

export default function ProgressRing({ steps, dailyGoal }: ProgressRingProps) {
  const milestone = getMilestone(steps);
  
  // The ring fills every 500 steps, or towards the daily goal?
  // "A faint circular progress ring around the number that fills as user approaches next 500-step milestone"
  
  const currentMilestoneBase = Math.floor(steps / 500) * 500;
  const nextMilestone = currentMilestoneBase + 500;
  const progressToNext = ((steps - currentMilestoneBase) / 500) * 100;
  
  // Total progress to daily goal can be a bigger, fainter ring, 
  // but let's stick to the 500-step checkpoint as requested.

  const radius = 170;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progressToNext / 100) * circumference;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <svg className="w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] -rotate-90">
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          fill="transparent"
          stroke={milestone.text}
          strokeWidth="1"
          className="opacity-5"
        />
        <motion.circle
          cx="50%"
          cy="50%"
          r={radius}
          fill="transparent"
          stroke={milestone.text}
          strokeWidth="3"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="opacity-40"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
