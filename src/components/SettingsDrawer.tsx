import { motion, AnimatePresence } from 'motion/react';
import { LogOut, Settings, CreditCard, User, RotateCcw } from 'lucide-react';
import { auth, db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useState } from 'react';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  steps: number;
  onReset: () => void;
  isPremium: boolean;
  userEmail: string | null;
}

export default function SettingsDrawer({ 
  isOpen, 
  onClose, 
  steps, 
  onReset, 
  isPremium,
  userEmail 
}: SettingsDrawerProps) {
  const goals = [3000, 5000, 8000, 10000, 12000];
  const [selectedGoal, setSelectedGoal] = useState(10000);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 p-8 rounded-t-[40px] z-50 bg-white/5 backdrop-blur-2xl border-t border-white/10 text-white"
          >
            <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-8" />
            
            <div className="space-y-8">
              {/* Goal Selector */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-4 font-medium">Daily Goal</p>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                  {goals.map(goal => (
                    <button
                      key={goal}
                      onClick={() => setSelectedGoal(goal)}
                      className={`px-6 py-3 rounded-2xl transition-all whitespace-nowrap ${
                        selectedGoal === goal 
                        ? 'bg-white text-black' 
                        : 'bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      {goal.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 gap-3">
                <button 
                  className="flex items-center justify-between p-5 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
                  onClick={() => alert('Razorpay simulation: Subscribed!')}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">{isPremium ? 'StepOne Pro ✓' : 'Remove Ads'}</p>
                      <p className="text-xs opacity-40">$1/month</p>
                    </div>
                  </div>
                </button>

                {userEmail ? (
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-semibold">Account</p>
                        <p className="text-xs opacity-40">{userEmail}</p>
                      </div>
                    </div>
                    <button onClick={() => auth.signOut()} className="text-white/40 hover:text-white">
                      <LogOut size={18} />
                    </button>
                  </div>
                ) : (
                  <button onClick={() => alert('Connect Google simulation')} className="p-5 rounded-2xl bg-white text-black font-bold">
                    Sign in with Google
                  </button>
                )}

                <button 
                  onClick={() => {
                    if (confirm('Reset today\'s steps?')) {
                      onReset();
                      onClose();
                    }
                  }}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                >
                  <RotateCcw size={20} />
                  <span className="font-bold">Reset today's steps</span>
                </button>
              </div>

              <p className="text-center text-[10px] opacity-20 py-4 uppercase tracking-widest font-mono">
                StepOne v1.0.0
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
