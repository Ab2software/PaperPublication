import React from 'react';
import { resolveAssetUrl } from '../config/api';

export function BrandLogo({ logoUrl, className = 'w-10 h-10' }) {
  if (logoUrl) {
    return (
      <img
        src={resolveAssetUrl(logoUrl)}
        alt="Global Book Publication"
        className={`${className} rounded-full object-cover border border-slate-200`}
      />
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="30" fill="#F0FDF4" stroke="#0F766E" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" fill="#FFFFFF" stroke="#162F7A" strokeWidth="1.5" />
      <path d="M18 36C22 32 27 32 32 35C37 32 42 32 46 36V44C42 41 37 41 32 44C27 41 22 41 18 44V36Z" fill="#0F766E" />
      <path d="M32 35V44" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="32" cy="23" r="6" fill="#FF9933" opacity="0.9" />
      <path d="M26 23H38M32 17V29" stroke="#162F7A" strokeWidth="1.2" />
    </svg>
  );
}

export function AshokaEmblem({ className = 'w-12 h-14' }) {
  return (
    <svg viewBox="0 0 80 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <g fill="#475569">
        <path d="M40 8C34 8 30 13 30 19C30 23 32 26 35 28H45C48 26 50 23 50 19C50 13 46 8 40 8Z" />
        <path d="M25 22C21 22 18 26 18 31C18 35 20 38 24 40H31V28C28 26 27 22 25 22Z" />
        <path d="M55 22C59 22 62 26 62 31C62 35 60 38 56 40H49V28C52 26 53 22 55 22Z" />
        <rect x="22" y="42" width="36" height="8" rx="2" />
        <circle cx="40" cy="58" r="7" stroke="#475569" strokeWidth="2.5" fill="none" />
        <circle cx="40" cy="58" r="2" />
        <path d="M20 68H60L56 76H24L20 68Z" />
      </g>
      <text x="40" y="88" textAnchor="middle" fontSize="7" fontWeight="700" fill="#475569">
        सत्यमेव जयते
      </text>
      <text x="40" y="96" textAnchor="middle" fontSize="5.5" fontWeight="600" fill="#64748B">
        Government of India
      </text>
    </svg>
  );
}

export function IndianFlag({ className = 'w-16 h-11' }) {
  return (
    <svg viewBox="0 0 90 60" className={`${className} rounded shadow-sm border border-slate-200`} xmlns="http://www.w3.org/2000/svg">
      <rect width="90" height="20" fill="#FF9933" />
      <rect y="20" width="90" height="20" fill="#FFFFFF" />
      <rect y="40" width="90" height="20" fill="#138808" />
      <circle cx="45" cy="30" r="7.5" fill="none" stroke="#000080" strokeWidth="1.2" />
      <circle cx="45" cy="30" r="1.5" fill="#000080" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 45 + Math.cos(angle) * 7.5;
        const y1 = 30 + Math.sin(angle) * 7.5;
        const x2 = 45 - Math.cos(angle) * 7.5;
        const y2 = 30 - Math.sin(angle) * 7.5;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#000080" strokeWidth="0.6" />;
      })}
    </svg>
  );
}

export function AshokaChakraWatermark({ className = 'w-64 h-64 opacity-[0.06]' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="90" stroke="#162F7A" strokeWidth="6" />
      <circle cx="100" cy="100" r="16" stroke="#162F7A" strokeWidth="5" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180;
        const x = 100 + Math.cos(angle) * 90;
        const y = 100 + Math.sin(angle) * 90;
        return <line key={i} x1="100" y1="100" x2={x} y2={y} stroke="#162F7A" strokeWidth="2.5" />;
      })}
    </svg>
  );
}

export function HeadquartersFallback() {
  return (
    <div className="w-full h-[460px] bg-gradient-to-br from-amber-100 via-stone-200 to-slate-300 relative flex flex-col justify-between p-6 overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#162F7A_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="relative z-10 mt-8 mx-auto w-full max-w-sm bg-white/95 backdrop-blur rounded-xl border-2 border-slate-800 p-5 shadow-xl text-center">
        <p className="text-[10px] font-bold tracking-widest text-amber-600 uppercase">GLOBAL HEADQUARTERS | INDIA</p>
        <h4 className="text-xl font-extrabold text-slate-900 mt-1">GLOBAL BOOK PUBLICATION</h4>
        <p className="text-[11px] font-semibold text-slate-600 mt-0.5">PUBLISHERS OF ACADEMIC, LITERARY & CHILDREN'S BOOKS</p>
        <p className="text-sm font-bold text-slate-800 mt-2">ग्लोबल बुक पब्लिकेशन</p>
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
          ISO 9001:2015 CERTIFIED | EST. 1978
        </div>
      </div>
      <div className="h-24" />
    </div>
  );
}

export function FounderFallback() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-700 to-navy flex flex-col items-center justify-center text-white p-6">
      <div className="w-24 h-24 rounded-full bg-white/15 border-2 border-white/40 flex items-center justify-center text-3xl font-extrabold">
        VP
      </div>
      <p className="mt-3 text-sm font-semibold text-white/90">Vijay Kumar Patil</p>
      <p className="text-xs text-white/60">Founder & CEO</p>
    </div>
  );
}

export function CertificateFallback({ title }) {
  return (
    <div className="w-full h-full bg-white border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-between text-center">
      <div className="w-full flex items-center justify-between">
        <AshokaEmblem className="w-7 h-8" />
        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-blue-900 text-white">GOVT. OF INDIA</span>
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Official Document</p>
        <p className="text-xs font-bold text-slate-800 mt-1 line-clamp-2">{title}</p>
      </div>
      <div className="w-full pt-2 border-t border-slate-100 flex items-center justify-between text-[9px] text-emerald-700 font-semibold">
        <span>VERIFIED</span>
        <span>REGD. MSME</span>
      </div>
    </div>
  );
}

export function UpiQrFallback({ upiId, upiName }) {
  return (
    <div className="bg-white rounded-2xl p-4 text-center shadow-inner">
      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
        <span className="w-4 h-4 rounded-full bg-sky-500 text-white text-[10px] inline-flex items-center justify-center font-bold">
          {(upiName || 'V')[0]}
        </span>
        <span>{upiName || 'Vishnu Saini'}</span>
      </div>
      <div className="w-36 h-36 mx-auto bg-white border-2 border-slate-200 rounded-xl p-2 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="5" y="5" width="28" height="28" fill="none" stroke="#111827" strokeWidth="5" />
          <rect x="13" y="13" width="12" height="12" fill="#111827" />
          <rect x="67" y="5" width="28" height="28" fill="none" stroke="#111827" strokeWidth="5" />
          <rect x="75" y="13" width="12" height="12" fill="#111827" />
          <rect x="5" y="67" width="28" height="28" fill="none" stroke="#111827" strokeWidth="5" />
          <rect x="13" y="75" width="12" height="12" fill="#111827" />
          <rect x="42" y="10" width="8" height="8" fill="#111827" />
          <rect x="42" y="26" width="16" height="8" fill="#111827" />
          <rect x="10" y="42" width="16" height="8" fill="#111827" />
          <rect x="34" y="42" width="30" height="16" fill="#111827" rx="2" />
          <rect x="72" y="42" width="18" height="8" fill="#111827" />
          <rect x="42" y="68" width="12" height="12" fill="#111827" />
          <rect x="62" y="68" width="28" height="10" fill="#111827" />
          <rect x="62" y="84" width="14" height="10" fill="#111827" />
          <rect x="82" y="84" width="10" height="10" fill="#111827" />
        </svg>
      </div>
      <p className="text-[10px] text-slate-500 mt-2 font-medium break-all">UPI ID: {upiId}</p>
    </div>
  );
}
