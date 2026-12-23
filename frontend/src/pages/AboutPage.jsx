import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Target,
  Users,
  Building2,
  Award,
  MapPin,
  Mail,
  Globe,
  Phone,
  Send,
  Quote,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Headphones,
  MessageCircle,
  HelpCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Navigation,
} from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { AshokaEmblem, AshokaChakraWatermark, FounderFallback } from '../components/Graphics';
import { resolveAssetUrl } from '../config/api';

export function AboutPage({ data }) {
  const { content } = data;
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const openApplyModal = (proj = null) => {
    setSelectedProject(proj);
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
      {/* 1. HERO BANNER */}
      <section className="relative py-16 px-4 sm:px-10 bg-gradient-to-b from-[#FFFDF9] via-white to-[#F4FAF5] overflow-hidden text-center border-b border-slate-100">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <AshokaChakraWatermark className="w-[460px] h-[460px] opacity-[0.07]" />
        </div>
        <div className="max-w-3xl mx-auto relative z-10">
          <AshokaEmblem className="w-16 h-20 mx-auto" />
          <p className="mt-4 text-sm sm:text-base font-extrabold tracking-wider text-[#FF8A2B] uppercase">
            GLOBAL BOOK PUBLICATION
          </p>
          <p className="text-xs font-extrabold tracking-wider text-[#162F7A] uppercase mt-0.5">
            {content.certificationsSection.orgSubtitle}
          </p>
          <p className="mt-1 text-[10px] tracking-[0.25em] text-slate-400 uppercase">
            {content.certificationsSection.motto}
          </p>

          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold text-[#162F7A] leading-tight">
            Empowering India&apos;s
            <br />
            <span className="text-[#FF8A2B]">Remote Workforce</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We&apos;re on a mission to create genuine, transparent opportunities that help people earn competitive
            income while maintaining flexibility in their lives.
          </p>
        </div>
      </section>

      {/* 2. OUR MISSION & WHO WE SERVE */}
      <section className="py-16 px-4 sm:px-10 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#FFF8F2] border border-orange-100 p-8">
            <div className="w-12 h-12 rounded-2xl bg-[#FF7B29] text-white flex items-center justify-center shadow-md shadow-orange-200">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="mt-6 text-2xl font-extrabold text-[#162F7A]">Our Mission</h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              To provide transparent, reliable work-from-home opportunities that empower individuals to earn
              competitive income while maintaining work-life balance. No hidden fees, no false promises.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F3FAF4] border border-emerald-100 p-8">
            <div className="w-12 h-12 rounded-2xl bg-[#16A34A] text-white flex items-center justify-center shadow-md shadow-emerald-200">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="mt-6 text-2xl font-extrabold text-[#162F7A]">Who We Serve</h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Students, homemakers, professionals, and anyone looking for flexible work opportunities. We build
              platforms that adapt to your schedule, not the other way around.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT GLOBAL BOOK PUBLICATION DETAILS */}
      <section className="py-14 px-4 sm:px-10 bg-slate-50/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#162F7A]">
              About Global Book Publication
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              A transparent overview of who we are, where we operate, and how to reach us.
            </p>
          </div>

          <div className="mt-10 bg-white rounded-3xl border border-slate-100 shadow-lg p-8 sm:p-10 grid md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7B29] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">COMPANY NAME</p>
                <p className="font-extrabold text-[#162F7A] mt-0.5">
                  {content.branding.siteName} {content.branding.siteSubtitle === 'PUBLICATION' ? 'Publication' : content.branding.siteSubtitle}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7B29] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">FOUNDER & CEO</p>
                <p className="font-extrabold text-[#162F7A] mt-0.5">{content.founder.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7B29] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">HEAD OFFICE</p>
                <p className="font-extrabold text-[#162F7A] text-sm mt-0.5 leading-relaxed">
                  {content.footer.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7B29] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">EMAIL</p>
                <a
                  href={`mailto:${content.contactSection.emailAddress}`}
                  className="font-extrabold text-[#162F7A] text-sm mt-0.5 block break-all hover:underline"
                >
                  {content.contactSection.emailAddress}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7B29] flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">WEBSITE</p>
                <a
                  href={content.footer.websiteUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="font-extrabold text-[#162F7A] text-sm mt-0.5 block break-all hover:underline"
                >
                  {content.footer.websiteUrl}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7B29] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">PHONE / WHATSAPP</p>
                <p className="font-extrabold text-[#162F7A] text-sm mt-0.5">
                  {content.contactSection.whatsappNumber}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7B29] flex items-center justify-center shrink-0">
                <Send className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">TELEGRAM SUPPORT</p>
                <a
                  href={content.footer.telegramSupportUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="font-extrabold text-[#162F7A] text-sm mt-0.5 block hover:underline"
                >
                  {content.contactSection.telegramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MEET OUR FOUNDER */}
      <section className="py-16 px-4 sm:px-10 bg-white">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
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
          </div>
        </div>
      </section>

      {/* 5. WHY PEOPLE TRUST US */}
      <section className="py-16 px-4 sm:px-10 bg-slate-50/40">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            TRUSTED &amp; VERIFIED
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#162F7A]">Why People Trust Us</h2>
          <p className="mt-2 text-sm text-slate-500">
            We&apos;ve built our reputation on transparency and prompt payments.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Transparent Process',
                desc: 'Clear guidelines, visible deadlines, and upfront payment terms.',
                Icon: ShieldCheck,
                bg: 'bg-orange-50 text-orange-500',
              },
              {
                title: 'Prompt Payments',
                desc: 'Advance payment within 10 minutes and full payment on delivery.',
                Icon: TrendingUp,
                bg: 'bg-emerald-50 text-emerald-600',
              },
              {
                title: 'Dedicated Support',
                desc: 'Our team is available to answer questions and provide guidance.',
                Icon: Users,
                bg: 'bg-indigo-50 text-indigo-600',
              },
              {
                title: 'Flexible Schedules',
                desc: 'Work when it suits you within the project timeline.',
                Icon: Sparkles,
                bg: 'bg-amber-50 text-amber-500',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-7 text-center">
                <div className={`w-12 h-12 rounded-2xl ${item.bg} mx-auto flex items-center justify-center`}>
                  <item.Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-5 font-extrabold text-[#162F7A] text-base">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WE'RE HERE TO HELP YOU */}
      <section className="py-16 px-4 sm:px-10 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-[11px] font-extrabold text-[#FF7B29] uppercase tracking-wider">
            <Headphones className="w-3.5 h-3.5" />
            GLOBAL BOOK PUBLICATION SUPPORT
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#162F7A]">We&apos;re Here to Help You</h2>
          <p className="mt-2.5 text-sm text-slate-500 max-w-xl mx-auto">
            Reach out through any of the channels below — our support team responds promptly to every query.
          </p>

          <div className="mt-10 grid md:grid-cols-2 gap-6 text-left">
            <div className="rounded-3xl bg-white border border-slate-100 shadow-md p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#162F7A] text-lg">WhatsApp Support</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Chat with our team for quick answers about projects, payments and registration.
                </p>
                <a
                  href={content.footer.whatsappUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs hover:bg-emerald-100"
                >
                  Chat on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-100 shadow-md p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <Send className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#162F7A] text-lg">Telegram Support</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Connect with us on Telegram for updates, guidance and direct assistance.
                </p>
                <a
                  href={content.footer.telegramSupportUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 text-sky-700 font-bold text-xs hover:bg-sky-100"
                >
                  Message on Telegram <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-100 shadow-md p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#162F7A] text-lg">Call Us</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Speak directly with our support team during working hours.
                </p>
                <a
                  href={`tel:${content.contactSection.callNumber}`}
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-50 text-orange-600 font-bold text-xs hover:bg-orange-100"
                >
                  Call {content.contactSection.callNumber} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-100 shadow-md p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#162F7A] text-lg">Email Support</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Send us a detailed message and we will reply within 24 hours.
                </p>
                <a
                  href={`mailto:${content.contactSection.emailAddress}`}
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs hover:bg-indigo-100"
                >
                  Email Us <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GOT QUESTIONS? WE'VE GOT ANSWERS */}
      <section className="py-16 px-4 sm:px-10 bg-slate-50/40 relative overflow-hidden">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 text-[#162F7A] text-[11px] font-extrabold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" /> NEED HELP?
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#162F7A] leading-tight">
              Got Questions?
              <br />
              We&apos;ve Got Answers.
            </h2>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Whether you&apos;re new to Global Book Publication or already working on a project, our team is ready
              to guide you at every step. Browse our FAQ for quick answers or reach out directly.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/faq')}
                className="px-6 py-3 rounded-xl bg-[#FF7B29] hover:bg-[#F37512] text-white font-bold text-sm inline-flex items-center gap-2 shadow-md"
              >
                Visit FAQ Page <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  navigate('/');
                  setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100);
                }}
                className="px-6 py-3 rounded-xl bg-white border border-[#162F7A] text-[#162F7A] font-bold text-sm hover:bg-slate-50"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-100 shadow-lg p-7">
            <h3 className="font-extrabold text-[#162F7A] text-base flex items-center gap-2 mb-5">
              <HelpCircle className="w-5 h-5 text-[#FF7B29]" />
              Common Questions
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600">
              {[
                'How do I register for a book typing project?',
                'What is the registration fee and why is it required?',
                'When will I receive my advance salary and full payment?',
                'What is the project deadline and how is work submitted?',
                'Am I eligible to work from home with Global Book Publication?',
              ].map((q) => (
                <li key={q} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-4 h-4 text-[#FF7B29]" />
              Support team responds within 24 hours
            </div>
          </div>
        </div>
      </section>

      {/* 8. READY TO START YOUR JOURNEY BANNER + HEAD OFFICE LOCATION */}
      <section className="py-16 px-4 sm:px-10 bg-white space-y-14">
        <div className="max-w-5xl mx-auto relative rounded-3xl bg-[#1B3186] text-white p-10 sm:p-14 text-center overflow-hidden shadow-xl">
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <AshokaChakraWatermark className="w-80 h-80 opacity-[0.08]" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold">Ready to start your journey?</h2>
            <p className="mt-3 text-sm text-blue-100 max-w-xl mx-auto">
              Join hundreds of people already earning through our platform. Secure your first project today.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => navigate('/projects')}
                className="px-7 py-3.5 rounded-xl bg-[#FF8A2B] hover:bg-[#F37512] text-white font-bold text-sm shadow-lg"
              >
                Browse Projects
              </button>
              <button
                onClick={() => openApplyModal(null)}
                className="px-7 py-3.5 rounded-xl border border-white/40 text-white font-bold text-sm hover:bg-white/10"
              >
                Contact Us
              </button>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-blue-100">
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp: {content.contactSection.whatsappNumber}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-sky-300" />
                Call: {content.contactSection.callNumber}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-orange-300" />
                {content.contactSection.emailAddress}
              </span>
            </div>
          </div>
        </div>

        {/* HEAD OFFICE LOCATION CARD */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-lg p-8 sm:p-10 flex items-start gap-6">
          <div className="w-14 h-14 rounded-2xl bg-[#FF7B29] text-white flex items-center justify-center shrink-0 shadow-md shadow-orange-200">
            <MapPin className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-extrabold text-[#162F7A]">Head Office Location</h3>
            <p className="mt-2 text-sm sm:text-base font-bold text-[#162F7A] leading-relaxed">
              {content.footer.address}
            </p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(content.footer.address || 'New Delhi')}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-50 text-[#FF7B29] font-bold text-xs hover:bg-orange-100"
            >
              <Navigation className="w-3.5 h-3.5" />
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
