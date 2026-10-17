import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { toast } from "sonner";

interface CreditTopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBuyCredits: (amount: number) => void;
}

export default function CreditTopupModal({ isOpen, onClose, onBuyCredits }: CreditTopupModalProps) {
  if (!isOpen) return null;

  const handlePurchase = (amount: number) => {
    onBuyCredits(amount);
    toast.success(`Success! ${amount} Credits added to your account.`);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
        >
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🪙</span>
              <h2 className="text-lg font-bold text-gray-900">Top-up AI Exam Credits</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center gap-2">
              <span>🎉</span>
              <span><strong>Welcome Bonus:</strong> নতুন স্টুডেন্টদের ২০ ক্রেডিট ফ্রি দেওয়া হয়েছে!</span>
            </div>

            <p className="text-xs text-gray-500">আপনার প্রয়োজন অনুযায়ী বিকাশ বা নগদ দিয়ে ইনস্ট্যান্ট রিচার্জ করুন:</p>

            <div className="p-4 rounded-xl border border-gray-200 hover:border-sky-500 transition-colors flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🪙</span>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">৫০ ক্রেডিট (50 Credits)</h4>
                  <span className="text-xs text-gray-500">১০টি ফুল AI প্র্যাকটিস টেস্ট</span>
                </div>
              </div>
              <button
                onClick={() => handlePurchase(50)}
                className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
              >
                ৳৫০ কিনুন
              </button>
            </div>

            <div className="p-4 rounded-xl border-2 border-sky-500 bg-sky-50/30 flex items-center justify-between cursor-pointer relative">
              <span className="absolute -top-2.5 right-4 bg-sky-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                ⭐ Popular
              </span>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🪙</span>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">১৫০ ক্রেডিট (150 Credits)</h4>
                  <span className="text-xs text-gray-500">৩০টি ফুল AI প্র্যাকটিস টেস্ট (২০% সাশ্রয়ী)</span>
                </div>
              </div>
              <button
                onClick={() => handlePurchase(150)}
                className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
              >
                ৳১২০ কিনুন
              </button>
            </div>

            <div className="p-4 rounded-xl border border-gray-200 hover:border-amber-500 transition-colors flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🪙</span>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">৫০০ ক্রেডিট (500 Credits)</h4>
                  <span className="text-xs text-gray-500">১০০টি ফুল AI টেস্ট (৪০% সাশ্রয়ী)</span>
                </div>
              </div>
              <button
                onClick={() => handlePurchase(500)}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
              >
                ৳৩০০ কিনুন
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

