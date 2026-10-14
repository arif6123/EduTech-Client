import { useState } from "react";
import { Video, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useCreateLessonMutation } from "@/redux/features/course/course.api";

interface AddLessonModalProps {
  isOpen: boolean;
  sectionId: string | null;
  sectionTitle: string;
  nextOrder: number;
  onClose: () => void;
}

export default function AddLessonModal({
  isOpen,
  sectionId,
  sectionTitle,
  nextOrder,
  onClose,
}: AddLessonModalProps) {
  const [title, setTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [order, setOrder] = useState(nextOrder || 1);
  const [isPreview, setIsPreview] = useState(false);

  const [createLesson, { isLoading }] = useCreateLessonMutation();

  if (!isOpen || !sectionId) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !videoUrl.trim() || isLoading) return;

    try {
      const res = await createLesson({
        section: sectionId,
        title: title.trim(),
        videoUrl: videoUrl.trim(),
        order: Number(order) || 1,
        isPreview,
      }).unwrap();

      if (res?.success) {
        toast.success("Video lecture added successfully!");
        onClose();
        setTitle("");
        setVideoUrl("");
        setIsPreview(false);
      }
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Failed to create lesson");
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-[#0ea5e9] flex items-center justify-center">
              <Video className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Add Video Lecture</h3>
              <p className="text-[11px] text-slate-400 truncate max-w-[240px]">{sectionTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase mb-1.5">
              Lecture Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 1.3 State Management Overview"
              className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-[#0ea5e9] text-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase mb-1.5">
              Video URL (YouTube or MP4 Stream) *
            </label>
            <input
              type="url"
              required
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/embed/... or .mp4"
              className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-[#0ea5e9] text-slate-800 dark:text-white"
            />
            <p className="text-[10px] text-slate-400 mt-1">Accepts YouTube embed links or direct video files (.mp4).</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase mb-1.5">
                Order Sequence *
              </label>
              <input
                type="number"
                value={order}
                min={1}
                required
                onChange={(e) => setOrder(Number(e.target.value))}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-[#0ea5e9] text-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase mb-1.5">
                Free Preview?
              </label>
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="isPreviewCheckbox"
                  checked={isPreview}
                  onChange={(e) => setIsPreview(e.target.checked)}
                  className="w-4 h-4 text-[#0ea5e9] rounded cursor-pointer"
                />
                <label
                  htmlFor="isPreviewCheckbox"
                  className="text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  Allow free preview
                </label>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 py-2.5 text-xs font-semibold bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Save Lecture</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

