import { Trophy } from "lucide-react";

export default function ExamLeaderboard() {
  return (
    <div className="space-y-6">
      {/* Student's Personal Standing Card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-bold text-xl shadow-xs">
            #12
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-gray-900 text-lg">Arif Hassan (You)</h3>
              <span className="text-xs bg-sky-50 text-sky-600 border border-sky-100 px-2.5 py-0.5 rounded-lg font-bold">
                Class 10
              </span>
            </div>
            <p className="text-xs text-gray-500">সারাদেশব্যাপী মেধা তালিকার শীর্ষ ১% শিক্ষার্থীর অন্তর্ভুক্ত!</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs bg-gray-50 border border-gray-100 px-5 py-3 rounded-xl">
          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-bold">Total Tests</span>
            <strong className="text-gray-900 text-sm font-bold">24 Exams</strong>
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-bold">Avg. Accuracy</span>
            <strong className="text-emerald-600 text-sm font-bold">88.4%</strong>
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <div>
            <span className="text-gray-400 block text-[10px] uppercase font-bold">Total Points</span>
            <strong className="text-sky-600 text-sm font-bold">485 Pts</strong>
          </div>
        </div>
      </div>

      {/* Nationwide Merit List Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-gray-900 text-lg">Top 10 Nationwide Merit List (Class 10)</h3>
          </div>
          <select className="px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 text-xs font-semibold text-gray-700 outline-none cursor-pointer">
            <option>Class 10 All Subjects</option>
            <option>Class 9 All Subjects</option>
            <option>Class 11 / 12 All Subjects</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/70 border-b border-gray-100 text-gray-500 font-semibold uppercase text-[11px]">
              <tr>
                <th className="py-3 px-6">Rank</th>
                <th className="py-3 px-6">Student Name</th>
                <th className="py-3 px-6">Institution / School</th>
                <th className="py-3 px-6">Score</th>
                <th className="py-3 px-6">Accuracy</th>
                <th className="py-3 px-6">Time Taken</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              <tr className="hover:bg-sky-50/30 transition-colors">
                <td className="py-3.5 px-6 font-bold text-amber-600 flex items-center gap-1.5">
                  <span className="text-base">🥇</span> #1
                </td>
                <td className="py-3.5 px-6 font-bold text-gray-900">Tanvir Ahmed</td>
                <td className="py-3.5 px-6 text-gray-500">Dhaka Residential Model College</td>
                <td className="py-3.5 px-6 font-bold text-gray-900">25 / 25</td>
                <td className="py-3.5 px-6 text-emerald-600 font-bold">100%</td>
                <td className="py-3.5 px-6 text-gray-500">12m 14s</td>
              </tr>
              <tr className="hover:bg-sky-50/30 transition-colors">
                <td className="py-3.5 px-6 font-bold text-slate-500 flex items-center gap-1.5">
                  <span className="text-base">🥈</span> #2
                </td>
                <td className="py-3.5 px-6 font-bold text-gray-900">Nafisa Karim</td>
                <td className="py-3.5 px-6 text-gray-500">Viqarunnisa Noon School & College</td>
                <td className="py-3.5 px-6 font-bold text-gray-900">24.75 / 25</td>
                <td className="py-3.5 px-6 text-emerald-600 font-bold">99.0%</td>
                <td className="py-3.5 px-6 text-gray-500">13m 40s</td>
              </tr>
              <tr className="hover:bg-sky-50/30 transition-colors">
                <td className="py-3.5 px-6 font-bold text-amber-700 flex items-center gap-1.5">
                  <span className="text-base">🥉</span> #3
                </td>
                <td className="py-3.5 px-6 font-bold text-gray-900">Samiul Haque</td>
                <td className="py-3.5 px-6 text-gray-500">Rajshahi Collegiate School</td>
                <td className="py-3.5 px-6 font-bold text-gray-900">24.50 / 25</td>
                <td className="py-3.5 px-6 text-emerald-600 font-bold">98.0%</td>
                <td className="py-3.5 px-6 text-gray-500">14m 10s</td>
              </tr>
              <tr className="bg-sky-50/40 font-semibold border-l-4 border-l-sky-500">
                <td className="py-3.5 px-6 font-bold text-sky-600">#12 (You)</td>
                <td className="py-3.5 px-6 font-bold text-sky-950">Arif Hassan</td>
                <td className="py-3.5 px-6 text-sky-800">Govt. Laboratory High School</td>
                <td className="py-3.5 px-6 font-bold text-sky-950">23.75 / 25</td>
                <td className="py-3.5 px-6 text-emerald-700 font-bold">95.0%</td>
                <td className="py-3.5 px-6 text-sky-700">16m 20s</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

