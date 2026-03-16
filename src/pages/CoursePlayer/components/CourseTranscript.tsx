import React, { useState } from "react";
import { Search, Play } from "lucide-react";
import type { ITranscriptItem } from "../coursePlayer.types";

const MOCK_TRANSCRIPTS: ITranscriptItem[] = [
  { id: "tr-1", time: "00:05", seconds: 5, text: "Welcome to this module wrap up and summary session." },
  { id: "tr-2", time: "01:15", seconds: 75, text: "We will review the project foundation, layout routing, and database schema modeling." },
  { id: "tr-3", time: "03:40", seconds: 220, text: "Make sure you have tested all API guards and authentication tokens properly." },
  { id: "tr-4", time: "06:20", seconds: 380, text: "Next, we will proceed to dashboard component integration and state management." },
  { id: "tr-5", time: "09:50", seconds: 590, text: "Here is the summary of best practices before submitting your assignment." },
  { id: "tr-6", time: "12:10", seconds: 730, text: "Congratulations on completing this module! See you in the next one." },
];

export const CourseTranscript: React.FC = React.memo(() => {
  const [search, setSearch] = useState("");

  const filteredTranscripts = MOCK_TRANSCRIPTS.filter((item) =>
    item.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full select-none">
      {/* Search Transcript */}
      <div className="relative mb-3.5">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search in transcript..."
          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
        />
      </div>

      {/* Transcript Items */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-player-scrollbar">
        {filteredTranscripts.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-xl bg-white dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-700 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 px-2 py-0.5 rounded-md font-mono flex items-center gap-1 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                <Play className="w-2.5 h-2.5 fill-current" />
                {item.time}
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
});

CourseTranscript.displayName = "CourseTranscript";
export default CourseTranscript;

