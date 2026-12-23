import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  FileText,
  Clock,
  IndianRupee,
  Zap,
  Wallet,
  Copy,
  Check,
  ShieldCheck,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { UpiQrFallback, AshokaChakraWatermark } from '../components/Graphics';
import { resolveAssetUrl } from '../config/api';

export function ProjectDetailPage({ data }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { content, projects } = data;
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const proj =
    projects.find((p) => p._id === id || encodeURIComponent(p.title) === id || p.title === id) ||
    projects[0];

  if (!proj) return null;

  const cleanFee = proj.fee.replace(/^Fee:\s*/i, '');

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(content.footer.upiId || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const timelineSteps = [
    {
      num: 1,
      side: 'right',
      badgeBg: 'bg-[#FF8A2B]',
      title: 'Register',
      desc: `Pay the registration fee of ${cleanFee} to secure your spot.`,
    },
    {
      num: 2,
      side: 'left',
      badgeBg: 'bg-[#16A34A]',
      title: 'Advance Salary',
      desc: `Get ${proj.advanceSalary} transferred to your account within 10–15 minutes.`,
    },
    {
      num: 3,
      side: 'right',
      badgeBg: 'bg-[#162F7A]',
      title: 'Write & Submit',
      desc: `Complete the writing work within ${proj.duration}.`,
    },
    {
      num: 4,
      side: 'left',
      badgeBg: 'bg-[#22C55E]',
      title: 'Final Payment',
      desc: `Get the remaining ${proj.advanceSalary} after successful delivery.`,
    },
  ];

  return (
    <SiteLayout
      data={data}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      selectedProject={proj}
      openApplyModal={() => setModalOpen(true)}
    >
      <section className="relative py-10 px-4 sm:px-10 bg-slate-50/40 overflow-hidden min-h-screen">
        <div className="pointer-events-none absolute right-0 top-52">
          <AshokaChakraWatermark className="w-72 h-72 opacity-[0.06]" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Back link */}
          <button
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#162F7A] hover:text-[#FF7B29] mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </button>

          {/* Hero Summary Card */}
          <div className="rounded-3xl bg-white border border-slate-100 shadow-lg overflow-hidden">
            <div className="h-1.5 tricolor-border-top" />
            <div className="p-7 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#162F7A]">{proj.title}</h1>
                  <p className="mt-2 text-sm sm:text-base text-slate-600">{proj.description}</p>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-orange-50 text-[#FF7B29] font-extrabold text-sm">
                  {proj.fee}
                </span>
              </div>

              <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm text-[#162F7A] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">TOTAL PAGES</p>
                    <p className="text-lg font-extrabold text-slate-900">{proj.pages}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm text-[#162F7A] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">DURATION</p>
                    <p className="text-lg font-extrabold text-slate-900">{proj.duration}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <IndianRupee className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">TOTAL SALARY</p>
                    <p className="text-lg font-extrabold text-emerald-700 leading-tight">{proj.totalSalary}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-orange-50 border border-orange-100 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FF8A2B] text-white flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-orange-600 uppercase tracking-wider">ADVANCE</p>
                    <p className="text-lg font-extrabold text-orange-600 leading-tight">{proj.advanceSalary}</p>
                    <p className="text-[10px] font-bold text-orange-500">in 10–15 minutes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Content: Timeline + Ready to begin? */}
          <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
            {/* LEFT: Timeline */}
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162F7A] mb-8">
                How This Handwriting Project Works
              </h2>

              <div className="relative py-2">
                {/* Vertical gradient center line */}
                <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#FF8A2B] via-[#16A34A] to-[#22C55E]" />

                <div className="space-y-8">
                  {timelineSteps.map((step) => (
                    <div key={step.num} className="relative grid sm:grid-cols-2 gap-6 items-center">
                      {/* Center number badge */}
                      <div
                        className={`hidden sm:flex absolute left-1/2 -translate-x-1/2 w-9 h-9 rounded-full ${step.badgeBg} text-white font-extrabold text-sm items-center justify-center shadow-md z-10`}
                      >
                        {step.num}
                      </div>

                      {step.side === 'left' ? (
                        <>
                          <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-6 sm:mr-6">
                            <h3 className="font-extrabold text-[#162F7A] text-base">{step.title}</h3>
                            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                          </div>
                          <div className="hidden sm:block" />
                        </>
                      ) : (
                        <>
                          <div className="hidden sm:block" />
                          <div className="bg-white rounded-2xl border border-slate-100 shadow-md p-6 sm:ml-6">
                            <h3 className="font-extrabold text-[#162F7A] text-base">{step.title}</h3>
                            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Ready to begin? Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-slate-100 shadow-xl p-6 sm:p-7 space-y-5 sticky top-24">
                <h3 className="text-xl font-extrabold text-[#162F7A]">Ready to begin?</h3>

                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                      REGISTRATION FEE
                    </span>
                    <span className="text-xl font-extrabold text-slate-900">{cleanFee}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">ADVANCE</span>
                    <div className="text-right">
                      <p className="text-lg font-extrabold text-emerald-600">{proj.advanceSalary}</p>
                      <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[9px] font-extrabold uppercase">
                        ADVANCE IN 10–15 MIN
                      </span>
                    </div>
                  </div>
                </div>

                {/* UPI QR */}
                {content.footer.upiQrUrl ? (
                  <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                    <img src={resolveAssetUrl(content.footer.upiQrUrl)} alt="UPI QR" className="w-40 h-40 mx-auto object-contain" />
                    <p className="text-[10px] text-slate-500 mt-2">UPI ID: {content.footer.upiId}</p>
                  </div>
                ) : (
                  <UpiQrFallback upiId={content.footer.upiId} upiName={content.footer.upiName} />
                )}

                {/* Official UPI ID */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                      <Wallet className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">OFFICIAL UPI ID</p>
                      <p className="text-xs font-extrabold text-slate-900 break-all">{content.footer.upiId}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyUpi}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 inline-flex items-center gap-1 shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    Copy
                  </button>
                </div>

                <button
                  onClick={() => {
                    navigate(`/payment/${proj._id || encodeURIComponent(proj.title)}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#FF8A2B] hover:bg-[#F37512] text-white font-extrabold text-sm shadow-md shadow-orange-200 transition"
                >
                  Proceed to Registration
                </button>

                <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Secure multi-step verification
                </p>

                <div className="pt-3 border-t border-slate-100 text-center space-y-2.5">
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">HAVE QUESTIONS?</p>
                  <a
                    href={content.footer.whatsappUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-100"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp {content.contactSection.whatsappNumber}
                  </a>
                  <a
                    href={`tel:${content.contactSection.callNumber}`}
                    className="w-full py-2.5 rounded-xl bg-blue-50 text-[#162F7A] font-bold text-xs flex items-center justify-center gap-2 hover:bg-blue-100"
                  >
                    <Phone className="w-4 h-4" />
                    Call {content.contactSection.callNumber}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
