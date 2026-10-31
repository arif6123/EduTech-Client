import { useState, useEffect } from "react";
import { X, Loader2, AlertCircle } from "lucide-react";
import type { ICreditPackage } from "@/pages/Credits/credits.types";
import { useCreateCreditPackageMutation } from "@/redux/features/credit/credit.api";

interface AdminPackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: ICreditPackage | null;
}

export default function AdminPackageModal({
  isOpen,
  onClose,
  initialData,
}: AdminPackageModalProps) {
  const [createCreditPackage, { isLoading: isCreating }] =
    useCreateCreditPackageMutation();

  const [name, setName] = useState("");
  const [credits, setCredits] = useState("");
  const [price, setPrice] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setCredits(initialData.credits ? String(initialData.credits) : "");
      setPrice(initialData.price ? String(initialData.price) : "");
      setIsActive(initialData.isActive ?? true);
    } else {
      setName("");
      setCredits("");
      setPrice("");
      setIsActive(true);
    }
    setErrorMessage(null);
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const creditsNum = parseInt(credits) || 0;
    const priceNum = parseFloat(price) || 0;

    if (!name.trim()) {
      setErrorMessage("Please enter a package name.");
      return;
    }
    if (creditsNum <= 0) {
      setErrorMessage("Credits amount must be greater than 0.");
      return;
    }
    if (priceNum <= 0) {
      setErrorMessage("Price must be greater than 0.");
      return;
    }

    try {
      await createCreditPackage({
        name: name.trim(),
        credits: creditsNum,
        price: priceNum,
        isActive,
      }).unwrap();

      onClose();
    } catch (err: unknown) {
      console.error("Failed to create credit package:", err);
      const apiError = err as { data?: { message?: string }; message?: string };
      setErrorMessage(
        apiError?.data?.message ||
        apiError?.message ||
        "Failed to create credit package. Please try again."
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {initialData ? "Edit Credit Package" : "Create Credit Package"}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
            type="button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error message banner */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Package Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Standard Pack (250 Credits)"
              disabled={isCreating}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 disabled:opacity-50"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Credits Amount
              </label>
              <input
                type="number"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
                placeholder="250"
                disabled={isCreating}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 disabled:opacity-50"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Price (BDT ৳)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="1000"
                disabled={isCreating}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 disabled:opacity-50"
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="inputPkgActive"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              disabled={isCreating}
              className="w-4 h-4 text-sky-600 rounded border-slate-300 focus:ring-sky-500 cursor-pointer"
            />
            <label
              htmlFor="inputPkgActive"
              className="font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Set active immediately in store
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={isCreating}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isCreating}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 cursor-pointer shadow-xs disabled:opacity-50 flex items-center gap-1.5"
            >
              {isCreating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{isCreating ? "Saving..." : initialData ? "Update Package" : "Create Package"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
