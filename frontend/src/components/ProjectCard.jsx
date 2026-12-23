import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Clock, IndianRupee, Zap } from 'lucide-react';
import { AshokaChakraWatermark } from './Graphics';

export function ProjectCard({ proj }) {
  const navigate = useNavigate();
  const projectSlug = proj._id || encodeURIComponent(proj.title);
  return (
    <div className="relative rounded-2xl bg-white border border-slate-100 shadow-md overflow-hidden flex flex-col justify-between">
      <div className="h-1.5 tricolor-border-top" />
      <div className="pointer-events-none absolute -right-12 -bottom-12 opacity-[0.06]">
        <AshokaChakraWatermark className="w-40 h-40 opacity-100" />
      </div>

      <div className="p-6 flex-1 flex flex-col relative z-10">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-extrabold text-[#162F7A] leading-snug">{proj.title}</h3>
          <span className="shrink-0 px-3 py-1 rounded-full bg-orange-50 text-[#FF7B29] text-xs font-bold">
            {proj.fee}
          </span>
        </div>
        <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">{proj.description}</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
              <FileText className="w-3 h-3" /> PAGES
            </p>
            <p className="mt-1 text-sm font-extrabold text-slate-900">{proj.pages}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
              <Clock className="w-3 h-3" /> DURATION
            </p>
            <p className="mt-1 text-sm font-extrabold text-slate-900">{proj.duration}</p>
          </div>
        </div>

        <div className="mt-3 p-3.5 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <IndianRupee className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-emerald-700 uppercase">TOTAL SALARY</p>
            <p className="text-base font-extrabold text-emerald-700">{proj.totalSalary}</p>
          </div>
        </div>

        <div className="mt-3 p-3.5 rounded-xl bg-orange-50 border border-orange-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-orange-500 uppercase">ADVANCE SALARY</p>
            <p className="text-base font-extrabold text-orange-500">{proj.advanceSalary}</p>
            <p className="text-[9px] font-bold text-orange-400 uppercase">{proj.advanceNote}</p>
          </div>
        </div>

        <button
          onClick={() => {
            navigate(`/projects/${projectSlug}`);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="mt-5 w-full py-3 rounded-xl bg-[#162F7A] hover:bg-[#10235e] text-white font-bold text-sm transition"
        >
          View Details &amp; Register
        </button>
      </div>
    </div>
  );
}
