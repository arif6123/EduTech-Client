import { useState, useRef, useEffect } from "react";
import { Video, X, Loader2, UploadCloud, CheckCircle2, Pencil } from "lucide-react";
import { toast } from "sonner";
import {
  useCreateLessonMutation,
  useUpdateLessonMutation,
  useUploadVideoMutation,
} from "@/redux/features/course/course.api";

export interface LessonToEdit {
  id: string;
  title: string;
  videoUrl: string;
  duration?: string;
  durationSeconds?: number;
  order: number;
  isPreview?: boolean;
}

interface AddLessonModalProps {
  isOpen: boolean;
  sectionId: string | null;
  sectionTitle: string;
  nextOrder: number;
  lessonToEdit?: LessonToEdit | null;
  onClose: () => void;
}

export default function AddLessonModal({
  isOpen,
  sectionId,
  sectionTitle,
  nextOrder,
  lessonToEdit,
  onClose,
}: AddLessonModalProps) {
  const [title, setTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [duration, setDuration] = useState("10:00");
  const [durationSeconds, setDurationSeconds] = useState(600);
  const [order, setOrder] = useState(nextOrder || 1);
  const [isPreview, setIsPreview] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [createLesson, { isLoading: isCreating }] = useCreateLessonMutation();
  const [updateLesson, { isLoading: isUpdating }] = useUpdateLessonMutation();
  const [uploadVideo, { isLoading: isUploadingVideo }] = useUploadVideoMutation();

  const isSaving = isCreating || isUpdating;

  // Pre-fill if editing an existing lesson
  useEffect(() => {
    if (lessonToEdit) {
      setTitle(lessonToEdit.title || "");
      setVideoUrl(lessonToEdit.videoUrl || "");
      setDuration(lessonToEdit.duration || "10:00");
      setDurationSeconds(lessonToEdit.durationSeconds || 600);
      setOrder(lessonToEdit.order || 1);
      setIsPreview(Boolean(lessonToEdit.isPreview));
    } else {
      setTitle("");
      setVideoUrl("");
      setDuration("10:00");
      setDurationSeconds(600);
      setOrder(nextOrder || 1);
      setIsPreview(false);
    }
  }, [lessonToEdit, nextOrder, isOpen]);

  if (!isOpen || !sectionId) return null;

  // Handle direct file selection & automatic upload to Cloudinary
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 100 * 1024 * 1024) {
      toast.error("Video file size must be under 100MB");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("video", file);

      toast.info(`Uploading "${file.name}" to Cloudinary...`);
      const res = await uploadVideo(formData).unwrap();

      if (res?.success && res?.data?.url) {
        setVideoUrl(res.data.url);
        if (res.data.durationFormatted) {
          setDuration(res.data.durationFormatted);
        }
        if (res.data.duration) {
          setDurationSeconds(res.data.duration);
        }
        toast.success("Video uploaded to Cloudinary successfully!");
      }
    } catch (err: any) {
      toast.error(
        err?.data?.message || err?.message || "Failed to upload video to Cloudinary"
      );
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !videoUrl.trim() || isSaving) return;

    try {
      if (lessonToEdit) {
        // Update existing lesson
        const res = await updateLesson({
          id: lessonToEdit.id,
          data: {
            title: title.trim(),
            videoUrl: videoUrl.trim(),
            duration: duration.trim(),
            durationSeconds: Number(durationSeconds) || 600,
            order: Number(order) || 1,
            isPreview,
          },
        }).unwrap();

        if (res?.success) {
          toast.success("Video lecture updated successfully!");
          onClose();
        }
      } else {
        // Create new lesson
        const res = await createLesson({
          section: sectionId,
          title: title.trim(),
          videoUrl: videoUrl.trim(),
          duration: duration.trim(),
          durationSeconds: Number(durationSeconds) || 600,
          order: Number(order) || 1,
          isPreview,
        }).unwrap();

        if (res?.success) {
          toast.success("Video lecture added successfully!");
          onClose();
        }
      }
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Failed to save lesson");
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-[#0ea5e9] flex items-center justify-center">
              {lessonToEdit ? <Pencil className="w-4 h-4" /> : <Video className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {lessonToEdit ? "Edit Video Lecture" : "Add Video Lecture"}
              </h3>
              <p className="text-[11px] text-slate-400 truncate max-w-[280px]">
                {sectionTitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Lecture Title */}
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

          {/* 1. Cloudinary File Upload Box */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase mb-1.5">
              Upload Video File (Auto-Upload to Cloudinary)
            </label>
            <div
              onClick={() => !isUploadingVideo && fileInputRef.current?.click()}
              className="border-2 border-dashed border-sky-300 dark:border-sky-800 hover:border-[#0ea5e9] rounded-xl p-4 text-center cursor-pointer bg-sky-50/40 dark:bg-sky-950/20 transition-all group"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleFileChange}
              />
              {isUploadingVideo ? (
                <div className="flex flex-col items-center justify-center gap-2 py-2 text-[#0ea5e9]">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="text-xs font-bold">Uploading video to Cloudinary...</span>
                  <span className="text-[10px] text-slate-400">Please wait while the stream is generated</span>
                </div>
              ) : videoUrl && videoUrl.includes("cloudinary.com") ? (
                <div className="flex flex-col items-center justify-center gap-1 py-1 text-emerald-600 dark:text-emerald-400">
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Video uploaded to Cloudinary!</span>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    Duration: {duration} • Click to replace file
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-1 text-slate-500 dark:text-slate-400 py-1">
                  <UploadCloud className="w-6 h-6 text-[#0ea5e9] group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Choose or drag & drop video file (MP4, WebM)
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Auto-uploads to your Cloudinary storage & extracts duration
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* 2. Direct Video URL & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase mb-1.5">
                Video Stream URL *
              </label>
              <input
                type="url"
                required
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://res.cloudinary.com/... or MP4"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-[#0ea5e9] text-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase mb-1.5">
                Duration (MM:SS)
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="14:30"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-[#0ea5e9] text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* Order Sequence and Free Preview */}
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

          {/* Modal Actions */}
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
              disabled={isSaving || isUploadingVideo}
              className="flex-1 py-2.5 text-xs font-semibold bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-xl shadow-xs cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <span>{lessonToEdit ? "Update Lecture" : "Save Lecture"}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
