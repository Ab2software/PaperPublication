import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Send,
  ArrowRight,
  BookOpen,
  ClipboardList,
  Clock,
  LifeBuoy,
  Building2,
  Award,
  IndianRupee,
  FileText,
  Headphones,
  MessageCircle,
  Mail,
  Phone,
  X,
  Quote,
  TrendingUp,
} from 'lucide-react';
import {
  AshokaEmblem,
  IndianFlag,
  AshokaChakraWatermark,
  HeadquartersFallback,
  FounderFallback,
  CertificateFallback,
} from './components/Graphics';
import { SiteLayout } from './components/SiteLayout';
import { ProjectCard } from './components/ProjectCard';
import { ReviewsSlider } from './components/ReviewsSlider';
import { resolveAssetUrl } from './config/api';

const FEATURE_ICON_MAP = {
  book: { Icon: BookOpen, bg: 'bg-orange-50 text-orange-500' },
  clipboard: { Icon: ClipboardList, bg: 'bg-emerald-50 text-emerald-600' },
  clock: { Icon: Clock, bg: 'bg-blue-50 text-blue-600' },
  lifebuoy: { Icon: LifeBuoy, bg: 'bg-amber-50 text-amber-500' },
};

const ABOUT_ICON_MAP = {
  building: { Icon: Building2, bg: 'bg-blue-50 text-blue-600' },
  award: { Icon: Award, bg: 'bg-amber-50 text-amber-500' },
  shield: { Icon: ShieldCheck, bg: 'bg-emerald-50 text-emerald-600' },
};

const WHY_THEME_MAP = {
  green: { card: 'bg-[#E8F9EE] border-emerald-100', iconBg: 'bg-white text-emerald-600', Icon: IndianRupee },
  blue: { card: 'bg-[#EBF2FF] border-blue-100', iconBg: 'bg-white text-blue-600', Icon: ShieldCheck },
  pink: { card: 'bg-[#FCEEF5] border-pink-100', iconBg: 'bg-white text-rose-600', Icon: Clock },
  yellow: { card: 'bg-[#FEF9E1] border-amber-100', iconBg: 'bg-white text-amber-600', Icon: FileText },
  orange: { card: 'bg-[#FFF3E6] border-orange-100', iconBg: 'bg-white text-orange-600', Icon: Headphones },
};

export default function App({ data }) {
  const { content, projects, certifications, reviews } = data;
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewCert, setPreviewCert] = useState(null);

  const openApplyModal = (project = null) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <SiteLayout
      data={data}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      selectedProject={selectedProject}
      openApplyModal={openApplyModal}
    >
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-b from-[#FFF9F2] via-[#FFFFFF] to-[#F3FAF4] pt-10 pb-16 px-4 sm:px-8 border-b border-slate-100"
      >
        <div className="pointer-events-none absolute right-10 bottom-10 opacity-[0.06]">
          <AshokaEmblem className="w-56 h-72" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white shadow-md border border-slate-100 mb-7">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-extrabold tracking-wider text-slate-800 uppercase">
              {content.hero.badgeText}
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-[54px] font-extrabold text-slate-950 tracking-tight leading-[1.12]">
            <span className="block">{content.hero.titleLine1}</span>
            <span className="block">{content.hero.titleLine2}</span>
            <span className="block">{content.hero.titleLine3}</span>
          </h2>

          <div className="mt-9 max-w-[760px] mx-auto bg-white border-[2px] border-slate-900 rounded-2xl shadow-xl overflow-hidden text-left">
            <div className="px-6 sm:px-10 py-6 flex items-center justify-between gap-4">
              <AshokaEmblem className="w-12 h-14 shrink-0" />
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#131B2E] tracking-tight leading-tight uppercase">
                  {content.hero.cardHeading}
                </h3>
                <div className="mt-2 h-1 w-28 mx-auto rounded-full tricolor-bar" />
              </div>
              <IndianFlag className="w-16 h-11 shrink-0" />
            </div>

            <div className="border-t-[1.5px] border-slate-900 px-6 sm:px-10 py-6 space-y-4">
              {(content.hero.cardBullets || []).map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">{bullet}</p>
                </div>
              ))}
            </div>
            <div className="h-1.5 tricolor-bar" />
          </div>

          <div className="mt-10 max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-700 leading-snug">
              {content.hero.earningsTitle}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed">
              {content.hero.parcelDescription}
            </p>
          </div>

          <div className="mt-7 max-w-3xl mx-auto bg-[#FFFCF5] border border-amber-100 rounded-2xl shadow-sm px-6 py-5">
            <p className="text-sm sm:text-base font-bold text-[#F5B062] leading-relaxed">
              {content.hero.noticeText}
            </p>
          </div>

          <div className="mt-8 max-w-3xl mx-auto">
            <p className="text-[11px] font-bold tracking-[0.15em] text-slate-400 uppercase mb-3">
              {content.hero.helpLabel}
            </p>
            <a
              href={content.footer.telegramSupportUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-[#7CCAF1] hover:bg-[#66BFEA] text-white font-bold text-sm sm:text-base shadow-md transition"
            >
              <Send className="w-4 h-4" />
              {content.hero.telegramBtnText}
            </a>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => openApplyModal(null)}
                className="px-7 py-3 rounded-xl bg-[#FBC08D] hover:bg-[#F7AF70] text-white font-bold text-sm shadow-md inline-flex items-center gap-2 transition"
              >
                {content.hero.applyBtnText}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.getElementById('handwriting-work')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3 rounded-xl bg-white border border-slate-300 text-[#162F7A] font-bold text-sm hover:bg-slate-50 transition"
              >
                {content.hero.learnMoreBtnText}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HANDWRITING PROJECT WORK SECTION */}
      <section id="handwriting-work" className="relative py-16 px-4 sm:px-10 bg-white overflow-hidden">
        <div className="pointer-events-none -left-16 bottom-10 absolute">
          <AshokaChakraWatermark className="w-60 h-60 opacity-[0.05]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-extrabold tracking-widest text-[#FF7B29] uppercase">
                {content.handwritingWork.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#162F7A] leading-tight">
                {content.handwritingWork.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {content.handwritingWork.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openApplyModal(null)}
                  className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white font-bold text-sm shadow-lg shadow-orange-200 inline-flex items-center gap-2 hover:opacity-95 transition"
                >
                  {content.handwritingWork.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                  🚀 {content.handwritingWork.limitedText}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              {(content.handwritingWork.features || []).map((feat, idx) => {
                const cfg = FEATURE_ICON_MAP[feat.icon] || FEATURE_ICON_MAP.book;
                const Icon = cfg.Icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition"
                  >
                    <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center mb-4`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-extrabold text-[#162F7A] text-base">{feat.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{feat.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-slate-100 shadow-lg p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <IndianRupee className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {content.handwritingWork.advanceSalary.title}
                    </h3>
                    <p className="text-[11px] font-bold tracking-wider text-emerald-600 uppercase flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {content.handwritingWork.advanceSalary.subtitle}
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm text-slate-600 leading-relaxed">
                  {content.handwritingWork.advanceSalary.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {(content.handwritingWork.advanceSalary.bullets || []).map((b, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-4 border-t border-slate-100 text-center">
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  {content.handwritingWork.advanceSalary.footerText}
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-100 shadow-lg p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <ClipboardList className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {content.handwritingWork.easyRegistration.title}
                    </h3>
                    <p className="text-[11px] font-bold tracking-wider text-blue-600 uppercase flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {content.handwritingWork.easyRegistration.subtitle}
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm text-slate-600 leading-relaxed">
                  {content.handwritingWork.easyRegistration.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {(content.handwritingWork.easyRegistration.bullets || []).map((b, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-4 border-t border-slate-100 text-center">
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  {content.handwritingWork.easyRegistration.footerText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US / OUR COMPANY SECTION */}
      <section id="about" className="relative py-16 px-4 sm:px-10 bg-slate-50/40 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-50 border border-orange-100 text-[#FF7B29] text-[11px] font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {content.aboutCompany.badgeText}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#162F7A]">
              {content.aboutCompany.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {content.aboutCompany.description}
            </p>

            <div className="mt-7 space-y-3.5">
              {(content.aboutCompany.highlights || []).map((item, idx) => {
                const cfg = ABOUT_ICON_MAP[item.icon] || ABOUT_ICON_MAP.building;
                const Icon = cfg.Icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm"
                  >
                    <div className={`w-11 h-11 rounded-xl ${cfg.bg} flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[#162F7A] text-sm sm:text-base">{item.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white">
              {content.aboutCompany.hqImageUrl ? (
                <img
                  src={resolveAssetUrl(content.aboutCompany.hqImageUrl)}
                  alt={content.aboutCompany.hqTitle}
                  className="w-full h-[460px] object-cover"
                />
              ) : (
                <HeadquartersFallback />
              )}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-slate-900/55 backdrop-blur-md px-5 py-4 text-white border border-white/15">
                <h4 className="font-extrabold text-base">{content.aboutCompany.hqTitle}</h4>
                <p className="text-xs text-white/85 flex items-center gap-1.5 mt-0.5">
                  <Building2 className="w-3.5 h-3.5" />
                  {content.aboutCompany.hqLocation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEET OUR FOUNDER SECTION */}
      <section className="relative py-16 px-4 sm:px-10 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-orange-400 via-emerald-400 to-blue-500 opacity-75 blur-[2px]" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl bg-slate-800">
                {content.founder.photoUrl ? (
                  <img
                    src={resolveAssetUrl(content.founder.photoUrl)}
                    alt={content.founder.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FounderFallback />
                )}
              </div>
              <div className="absolute bottom-3 right-0 bg-white rounded-2xl shadow-lg border border-slate-100 px-4 py-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-orange-50 text-[#FF7B29] flex items-center justify-center">
                  <Quote className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#162F7A] leading-tight">
                    {content.founder.badgeTitle}
                  </p>
                  <p className="text-[11px] text-slate-500">{content.founder.badgeSubtitle}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#162F7A]">{content.founder.title}</h2>
            <p className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#FF8A2B]">{content.founder.name}</p>
            <p className="mt-1 text-xs sm:text-sm font-bold text-slate-600">{content.founder.role}</p>

            <div className="mt-5 space-y-4 text-sm text-slate-600 leading-relaxed">
              {(content.founder.bioParagraphs || []).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-10">
              {(content.founder.stats || []).map((st, idx) => (
                <div key={idx}>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#162F7A]">{st.value}</p>
                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mt-0.5">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE GLOBAL BOOK PUBLICATION */}
      <section className="py-16 px-4 sm:px-10 bg-slate-50/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#162F7A]">{content.whyChoose.title}</h2>
            <p className="mt-2.5 text-sm text-slate-500">{content.whyChoose.subtitle}</p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(content.whyChoose.cards || []).map((card, idx) => {
              const theme = WHY_THEME_MAP[card.theme] || WHY_THEME_MAP.green;
              const Icon = theme.Icon;
              const isLastPair = idx >= 3;
              return (
                <div
                  key={idx}
                  className={`relative rounded-3xl border p-7 ${theme.card} ${
                    isLastPair && idx === 3 ? 'lg:col-start-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className={`w-11 h-11 rounded-xl ${theme.iconBg} shadow-sm flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <CheckCircle2 className="w-14 h-14 text-slate-900/10" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GOVERNMENT VERIFIED CERTIFICATIONS */}
      <section id="certifications" className="relative py-16 px-4 sm:px-10 bg-white overflow-hidden">
        <div className="h-0.5 tricolor-bar mb-12" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <AshokaEmblem className="w-12 h-14 mx-auto" />
            <p className="mt-3 text-sm font-extrabold tracking-wider text-[#FF8A2B] uppercase">
              {content.certificationsSection.orgTitle}
            </p>
            <p className="text-xs font-extrabold tracking-wider text-[#162F7A] uppercase">
              {content.certificationsSection.orgSubtitle}
            </p>
            <p className="mt-1 text-[10px] tracking-[0.25em] text-slate-400 uppercase">
              {content.certificationsSection.motto}
            </p>

            <div className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-slate-100 shadow-sm text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              {content.certificationsSection.badgeText}
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#162F7A]">
              {content.certificationsSection.title}
            </h2>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed">
              {content.certificationsSection.subtitle}
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert._id || cert.title}
                onClick={() => setPreviewCert(cert)}
                className="cursor-pointer group rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition p-5 flex flex-col"
              >
                <div className="h-44 rounded-xl bg-slate-50 overflow-hidden flex items-center justify-center p-3 border border-slate-100">
                  {cert.imageUrl ? (
                    <img
                      src={resolveAssetUrl(cert.imageUrl)}
                      alt={cert.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition"
                    />
                  ) : (
                    <CertificateFallback title={cert.title} />
                  )}
                </div>
                <h3 className="mt-4 text-center font-extrabold text-[#162F7A] text-sm sm:text-base">
                  {cert.title}
                </h3>
                <p className="mt-1 text-center text-xs text-slate-500 leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HANDWRITING & BOOK TYPING PROJECTS */}
      <section id="projects" className="py-16 px-4 sm:px-10 bg-slate-50/40">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#162F7A]">
                {content.projectsSection.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500 max-w-xl">{content.projectsSection.subtitle}</p>
            </div>
            <button
              onClick={() => openApplyModal(null)}
              className="px-6 py-2.5 rounded-full border border-[#162F7A] text-[#162F7A] font-bold text-xs sm:text-sm hover:bg-[#162F7A] hover:text-white inline-flex items-center gap-2 transition"
            >
              {content.projectsSection.ctaText}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((proj) => (
              <ProjectCard key={proj._id || proj.title} proj={proj} onApply={openApplyModal} />
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMERS REVIEW SECTION */}
      <ReviewsSlider content={content} reviews={reviews} />

      {/* CONTACT & SUPPORT SECTION */}
      <section id="contact" className="py-16 px-4 sm:px-10 bg-slate-50/40">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-extrabold tracking-widest text-[#FF8A2B] uppercase">
            {content.contactSection.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#162F7A]">
            {content.contactSection.title}
          </h2>
          <p className="mt-3 text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
            {content.contactSection.subtitle}
          </p>

          <div className="mt-10 rounded-3xl bg-[#ECF9F3] border border-emerald-100 p-6 sm:p-10">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href={content.footer.whatsappUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col items-center text-center"
              >
                <div className="w-11 h-11 rounded-full bg-emerald-500 text-white flex items-center justify-center mb-3">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-[#162F7A] text-sm">WhatsApp</h4>
                <p className="text-xs text-slate-500 mt-1">{content.contactSection.whatsappNumber}</p>
              </a>

              <a
                href={content.footer.telegramSupportUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col items-center text-center"
              >
                <div className="w-11 h-11 rounded-full bg-sky-500 text-white flex items-center justify-center mb-3">
                  <Send className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-[#162F7A] text-sm">Telegram</h4>
                <p className="text-xs text-slate-500 mt-1">{content.contactSection.telegramHandle}</p>
              </a>

              <a
                href={`tel:${content.contactSection.callNumber}`}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col items-center text-center"
              >
                <div className="w-11 h-11 rounded-full bg-orange-500 text-white flex items-center justify-center mb-3">
                  <Phone className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-[#162F7A] text-sm">Call</h4>
                <p className="text-xs text-slate-500 mt-1">{content.contactSection.callNumber}</p>
              </a>

              <a
                href={`mailto:${content.contactSection.emailAddress}`}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col items-center text-center"
              >
                <div className="w-11 h-11 rounded-full bg-emerald-700 text-white flex items-center justify-center mb-3">
                  <Mail className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-[#162F7A] text-sm">Email</h4>
                <p className="text-xs text-slate-500 mt-1 break-all">{content.contactSection.emailAddress}</p>
              </a>
            </div>

            <a
              href={content.footer.whatsappUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0F8A72] hover:bg-[#0c745f] text-white font-bold text-sm shadow-md transition"
            >
              <MessageCircle className="w-4 h-4" />
              {content.contactSection.whatsappBtnText}
            </a>
          </div>
        </div>
      </section>

      {/* Certificate Lightbox Modal */}
      {previewCert && (
        <div
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-[#162F7A]">{previewCert.title}</h3>
              <button onClick={() => setPreviewCert(null)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="h-72 bg-slate-50 rounded-xl flex items-center justify-center p-4 border border-slate-100">
              {previewCert.imageUrl ? (
                <img src={resolveAssetUrl(previewCert.imageUrl)} alt={previewCert.title} className="max-h-full object-contain" />
              ) : (
                <CertificateFallback title={previewCert.title} />
              )}
            </div>
            <p className="mt-4 text-sm text-slate-600">{previewCert.description}</p>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
