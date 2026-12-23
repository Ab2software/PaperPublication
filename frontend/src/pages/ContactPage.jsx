import React, { useState } from 'react';
import { publicApi } from '../config/api';
import {
  MapPin,
  Mail,
  Globe,
  MessageCircle,
  Send,
  Phone,
  Wallet,
  Copy,
  Check,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { AshokaChakraWatermark, UpiQrFallback } from '../components/Graphics';
import { resolveAssetUrl } from '../config/api';

export function ContactPage({ data }) {
  const { content } = data;
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');

  const openApplyModal = (proj = null) => {
    setSelectedProject(proj);
    setModalOpen(true);
  };

  const handleCopy = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      await publicApi.post('/applications', {
        fullName: name,
        email,
        phone,
        message,
        projectTitle: 'Contact Page Inquiry',
      });
      setSent(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const mapQuery = encodeURIComponent(content.footer.address || 'Badarpur, New Delhi, India');

  return (
    <SiteLayout
      data={data}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      selectedProject={selectedProject}
      openApplyModal={openApplyModal}
    >
      <section className="relative py-14 px-4 sm:px-10 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/40 overflow-hidden">
        <div className="pointer-events-none absolute right-0 top-10">
          <AshokaChakraWatermark className="w-72 h-72 opacity-[0.06]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900">
              Get in <span className="text-slate-500">Touch</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Have questions about our projects or registration process? We&apos;re here to help. Send us a message
              or visit our head office.
            </p>
          </div>

          <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Send us a message form */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 shadow-lg p-7 sm:p-9">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Send us a message</h2>

              {sent ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-3" />
                  <h3 className="text-lg font-extrabold text-slate-900">Message Sent!</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Thank you for contacting us. Our support team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-[#FF7B29] text-white font-bold text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">{error}</div>}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={content.contactSection.callNumber}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how we can help you..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-3.5 rounded-xl bg-[#FF8A2B] hover:bg-[#F37512] text-white font-bold text-sm shadow-md shadow-orange-200 transition disabled:opacity-60"
                  >
                    {sending ? 'Sending...' : 'Send message'}
                  </button>
                </form>
              )}
            </div>

            {/* RIGHT: Head Office + Contact Info + QR */}
            <div className="lg:col-span-5 space-y-6">
              {/* Dark Head Office Card */}
              <div className="rounded-3xl bg-[#0B1120] text-white p-7 shadow-xl">
                <div className="w-11 h-11 rounded-2xl bg-white text-slate-900 flex items-center justify-center mb-5">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold">Head Office Location</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">{content.footer.address}</p>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-bold uppercase tracking-wider">VISIT US</span>
                  <span className="font-semibold text-white">Mon–Sat, 10AM – 6PM</span>
                </div>
              </div>

              {/* Contact Info Card */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-lg p-7 space-y-5">
                <h3 className="text-xl font-extrabold text-slate-900">Contact Info</h3>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-slate-900 text-sm">Email</p>
                    <a
                      href={`mailto:${content.contactSection.emailAddress}`}
                      className="text-xs font-semibold text-slate-700 break-all hover:underline"
                    >
                      {content.contactSection.emailAddress}
                    </a>
                    <p className="text-[11px] text-slate-400 mt-0.5">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-slate-900 text-sm">Website</p>
                    <a
                      href={content.footer.websiteUrl || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-slate-700 break-all hover:underline"
                    >
                      {content.footer.websiteUrl}
                    </a>
                    <p className="text-[11px] text-slate-400 mt-0.5">Visit our official website</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900 text-sm">WhatsApp Support</p>
                    <a
                      href={content.footer.whatsappUrl || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-slate-700 hover:underline"
                    >
                      {content.contactSection.whatsappNumber}
                    </a>
                    <p className="text-[11px] text-slate-400 mt-0.5">Instant query resolution</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center shrink-0">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900 text-sm">Telegram Channel</p>
                    <a
                      href={content.footer.telegramChannelUrl || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-slate-700 hover:underline"
                    >
                      {content.contactSection.telegramHandle}
                    </a>
                    <p className="text-[11px] text-slate-400 mt-0.5">Join our community for updates</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-extrabold text-slate-900 text-sm">Phone</p>
                    <div className="flex items-center gap-2">
                      <a href={`tel:${content.contactSection.callNumber}`} className="text-xs font-semibold text-slate-700">
                        {content.contactSection.callNumber}
                      </a>
                      <button
                        onClick={() => handleCopy(content.contactSection.callNumber, 'phone')}
                        className="text-slate-400 hover:text-slate-700"
                      >
                        {copied === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">Available during working hours</p>
                  </div>
                </div>

                {/* Official UPI ID Box */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                      <Wallet className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">OFFICIAL UPI ID</p>
                      <p className="text-xs font-extrabold text-slate-900 break-all">{content.footer.upiId}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleCopy(content.footer.upiId, 'upi')}
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 inline-flex items-center gap-1"
                    >
                      {copied === 'upi' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy
                    </button>
                    <a
                      href={`upi://pay?pa=${encodeURIComponent(content.footer.upiId || '')}&pn=${encodeURIComponent(
                        content.footer.upiName || 'Global Book Publication'
                      )}`}
                      className="px-3 py-2 rounded-xl bg-[#FF8A2B] text-white text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Send className="w-3 h-3" />
                      Pay Now
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Contact via QR */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-lg p-7 text-center">
                <h3 className="text-lg font-extrabold text-slate-900">Quick Contact via QR</h3>
                <p className="text-xs text-slate-500 mt-1 mb-4">
                  Scan this code with any UPI app to easily pay for projects or save our payment details.
                </p>
                {content.footer.upiQrUrl ? (
                  <div className="bg-slate-50 rounded-2xl p-4 inline-block">
                    <img src={resolveAssetUrl(content.footer.upiQrUrl)} alt="UPI QR" className="w-40 h-40 mx-auto object-contain" />
                    <p className="text-[10px] text-slate-500 mt-2">UPI ID: {content.footer.upiId}</p>
                  </div>
                ) : (
                  <UpiQrFallback upiId={content.footer.upiId} upiName={content.footer.upiName} />
                )}
              </div>
            </div>
          </div>

          {/* OUR LOCATION MAP CARD */}
          <div className="mt-12 bg-white rounded-3xl border border-slate-100 shadow-lg p-6 sm:p-8">
            <div className="flex items-start gap-3.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7B29] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#162F7A]">Our Location</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{content.footer.address}</p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-80 bg-slate-100">
              <iframe
                title="Head Office Location"
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-white rounded-xl shadow-lg p-4 max-w-xs border border-slate-100">
                <p className="font-extrabold text-slate-900 text-sm">Head Office</p>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{content.footer.address}</p>
                <a
                  href={`https://maps.google.com/?q=${mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-bold hover:bg-blue-700"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
