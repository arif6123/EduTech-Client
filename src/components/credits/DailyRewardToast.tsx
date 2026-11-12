import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Coins, X } from "lucide-react";

interface DailyRewardToastProps {
  isOpen: boolean;
  onClose: () => void;
  credits?: number;
}

export default function DailyRewardToast({
  isOpen,
  onClose,
  credits = 2,
}: DailyRewardToastProps) {
  // LeetCode style: Auto-dismiss after 4.5 seconds
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -25, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] pointer-events-auto flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/95 dark:bg-white/95 text-white dark:text-slate-900 shadow-xl shadow-black/15 backdrop-blur-md border border-slate-700/50 dark:border-slate-200 select-none"
        >
          <div className="w-6 h-6 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-400 dark:text-amber-600 shrink-0">
            <Coins className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-medium">
            You received{" "}
            <strong className="text-amber-400 dark:text-amber-600 font-bold">
              +{credits} Daily Bonus Credits
            </strong>{" "}
            today!
          </span>
          <button
            type="button"
            onClick={onClose}
            className="ml-1 text-slate-400 hover:text-white dark:hover:text-slate-900 transition-colors p-0.5 cursor-pointer"
            aria-label="Close notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
