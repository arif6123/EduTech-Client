import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CalendarClock, Play, BellPlus, Check } from "lucide-react";
import { toast } from "sonner";

interface LiveScheduledExamsProps {
  selectedClass: string;
  onStartExam: (title: string, subtitle: string, questions: number, minutes: number) => void;
}

const SCHEDULED_EXAMS = [
  {
    id: "exam-1",
    class: "9",
    classLabel: "Class 9",
    title: "পদার্থবিজ্ঞান: বল ও গতিবিদ্যা",
    desc: "অধ্যায় ৩ ও ৪ এর পূর্ণাঙ্গ বোর্ড স্ট্যান্ডার্ড এমসিকিউ মডেল টেস্ট।",
    timeText: "কাল রাত ৮:০০ টা",
    startsIn: "22h : 15m : 10s",
    questions: 20,
    duration: 20,
    registered: 845,
    negative: "-০.২৫",
  },
  {
    id: "exam-2",
    class: "10",
    classLabel: "Class 10 (SSC)",
    title: "রসায়ন: মৌলের পর্যায়বৃত্ত ধর্ম ও বন্ধন",
    desc: "অধ্যায় ৪ ও ৫ এর বোর্ড ফাইনাল স্পেশাল সুপার এমসিকিউ টেস্ট।",
    timeText: "শনিবার রাত ৯:০০ টা",
    startsIn: "46h : 30m : 00s",
    questions: 25,
    duration: 25,
    registered: 1150,
    negative: "-০.২৫",
  },
  {
    id: "exam-3",
    class: "12",
    classLabel: "Class 12 (HSC)",
    title: "উচ্চতর গণিত ২য় পত্র: কণিক ও দ্বিপদী",
    desc: "অধ্যায় ৬ ও ৭ এর পূর্ণাঙ্গ প্র্যাকটিস মডেল টেস্ট।",
    timeText: "রবিবার সন্ধ্যা ৭:০০ টা",
    startsIn: "68h : 10m : 25s",
    questions: 25,
    duration: 25,
    registered: 920,
    negative: "-০.২৫",
  },
];

export default function LiveScheduledExams({ selectedClass, onStartExam }: LiveScheduledExamsProps) {
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);

  const filteredExams = SCHEDULED_EXAMS.filter(
    (exam) => selectedClass === "all" || exam.class === selectedClass
  );

  const handleRegister = (id: string) => {
    if (registeredIds.includes(id)) return;
    setRegisteredIds((prev) => [...prev, id]);
    toast.success("Registered! You will receive an SMS reminder 15m before the exam.");
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner: Live Ongoing Exam Right Now */}
      <div className="bg-gradient-to-r from-sky-900 to-indigo-900 text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-sky-500/15 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-500 text-white animate-pulse">
                <span className="w-2 h-2 rounded-full bg-white" /> LIVE NOW
              </span>
              <span className="text-xs bg-white/10 px-2.5 py-1 rounded-full font-medium border border-white/15">
                Class 10 • সাধারণ গণিত
              </span>
            </div>
            <h2 className="text-xl font-bold">সারাদেশব্যাপী মেগা মডেল টেস্ট: ত্রিকোণমিতি ও পরিমিতি</h2>
            <p className="text-xs text-sky-200 leading-relaxed max-w-2xl">
              সারা দেশের ১,৪২০ জন পরীক্ষার্থীর সাথে একই সময়ে লাইভ অংশগ্রহণ করুন। র্যাংক ও রেজাল্ট সাথে সাথে পাবেন।
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-sky-100 pt-1">
              <span>⏱️ ২৫ মিনিট</span>
              <span>•</span>
              <span>📝 ২৫টি প্রশ্ন</span>
              <span>•</span>
              <span>⚠️ নেগেটিভ মার্কিং -০.২৫</span>
              <span>•</span>
              <span>👥 ১,৪২০ জন পরীক্ষার্থী যুক্ত</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-end gap-3 w-full lg:w-auto">
            <div className="bg-white/10 border border-white/20 px-4 py-2 rounded-xl text-center">
              <span className="text-[10px] text-sky-200 block uppercase font-semibold">পরীক্ষা শেষ হতে বাকি:</span>
              <span className="text-xl font-mono font-extrabold text-amber-300">18m : 42s</span>
            </div>
            <button
              onClick={() =>
                onStartExam(
                  "সারাদেশব্যাপী মেগা মডেল টেস্ট: ত্রিকোণমিতি ও পরিমিতি",
                  "Class 10 • সাধারণ গণিত",
                  25,
                  25
                )
              }
              className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-sky-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>পরীক্ষায় অংশ নিন (Live Exam)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Scheduled Exam Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-gray-900" />
            <h3 className="font-bold text-gray-900 text-lg">Upcoming Scheduled Routine</h3>
          </div>
          <span className="text-xs text-gray-500 font-medium">Auto Countdown Timer Enabled</span>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredExams.map((exam) => {
              const isRegistered = registeredIds.includes(exam.id);
              return (
                <motion.div
                  layout
                  key={exam.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs bg-sky-50 text-sky-600 border border-sky-100 px-2.5 py-0.5 rounded-lg font-bold">
                        {exam.classLabel}
                      </span>
                      <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-md">
                        {exam.timeText}
                      </span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-base mb-1">{exam.title}</h4>
                    <p className="text-xs text-gray-500 mb-4">{exam.desc}</p>

                    <div className="space-y-2 text-xs text-gray-600 mb-4 bg-gray-50/70 p-3 rounded-xl border border-gray-100">
                      <div className="flex justify-between">
                        <span>Questions & Time:</span>
                        <span className="font-bold text-gray-900">
                          {exam.questions} টি প্রশ্ন • {exam.duration} মিনিট
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Registered Students:</span>
                        <span className="font-bold text-sky-600">{exam.registered} জন</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Negative Marking:</span>
                        <span className="font-medium text-amber-700">{exam.negative}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>Starts in:</span>
                      <span className="font-mono font-bold text-sky-600">{exam.startsIn}</span>
                    </div>

                    <button
                      onClick={() => handleRegister(exam.id)}
                      disabled={isRegistered}
                      className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        isRegistered
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default"
                          : "bg-sky-50 hover:bg-sky-100 text-sky-600 border border-sky-200"
                      }`}
                    >
                      {isRegistered ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Registered!</span>
                        </>
                      ) : (
                        <>
                          <BellPlus className="w-3.5 h-3.5" />
                          <span>Register for Exam (Free)</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

