import React, { useState } from 'react';
import { ChevronDown, MessageCircle, Send, Phone, Mail, MessageSquare } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { ReviewsSlider } from '../components/ReviewsSlider';

const DEFAULT_PAGE_FAQS = [
  {
    question: 'Kya yeh kaam ghar se ho sakta hai?',
    answer:
      'Haan, yeh 100% work-from-home project hai. Company aapko courier ke zariye novel, blank sheets aur pens bhejti hai aur aap ghar baithe apni handwriting mein likh kar submit kar sakte hain.',
  },
  {
    question: 'Registration fee kya hai?',
    answer:
      'Project ke hisaab se ek chhoti one-time refundable registration fee lagti hai (Rs 550 – Rs 950), jo aapki 50% advance salary ke saath merge aur refund kar di jaati hai.',
  },
  {
    question: 'Advance kab milta hai?',
    answer:
      'Registration complete hone ke 10–15 minutes ke andar aapka 50% advance salary direct bank transfer (NEFT/IMPS/UPI) ke zariye bhej diya jaata hai.',
  },
  {
    question: 'Kitni qualification chahiye?',
    answer:
      'Kisi special degree ki zaroorat nahi hai. Students, homemakers aur koi bhi vyakti jinki handwriting saaf aur readable ho, apply kar sakte hain.',
  },
  {
    question: 'Fake pages se kaise bachein?',
    answer:
      'Sirf hamari official website aur official Telegram (@Anita_kumari_GBP) / WhatsApp (+91 8905234079) ke zariye hi registration karein.',
  },
];

export function FaqPage({ data }) {
  const { content, reviews } = data;
  const [openIdx, setOpenIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const openApplyModal = (proj = null) => {
    setSelectedProject(proj);
    setModalOpen(true);
  };

  const faqs = content.faqs?.length >= 4 ? content.faqs : DEFAULT_PAGE_FAQS;

  return (
    <SiteLayout
      data={data}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      selectedProject={selectedProject}
      openApplyModal={openApplyModal}
    >
      {/* 1. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <section className="py-14 px-4 sm:px-10 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#162F7A]">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
              Global Book Publication ke handwriting projects aur registration se jude aam sawalon ke jawab.
            </p>
          </div>

          <div className="mt-10 space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-extrabold text-slate-900 text-sm sm:text-base">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. CUSTOMERS REVIEW SLIDER */}
      <ReviewsSlider content={content} reviews={reviews} />

      {/* 3. ABHI BHI SAWAL HAIN? */}
      <section className="py-12 px-4 sm:px-10 bg-white">
        <div className="max-w-5xl mx-auto rounded-3xl bg-[#ECF9F3] border border-emerald-100 p-8 sm:p-12 text-center">
          <MessageSquare className="w-8 h-8 text-[#0F8A72] mx-auto" />
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#162F7A]">Abhi bhi sawal hain?</h2>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Support team se WhatsApp, Telegram, call ya email ke zariye sampark karein. Payment se pehle project
            aur terms se jude sawal zaroor poochhein.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
      </section>
    </SiteLayout>
  );
}
