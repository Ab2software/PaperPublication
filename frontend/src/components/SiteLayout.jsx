import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  Folder,
  Info,
  Phone,
  Send,
  Mail,
  Globe,
  Wallet,
  MapPin,
  Copy,
  Check,
  Users,
  Menu,
  X,
  MessageCircle,
} from 'lucide-react';
import { BrandLogo, AshokaEmblem, AshokaChakraWatermark, UpiQrFallback } from './Graphics';
import { ApplicationModal, FaqModal } from './ApplicationModal';
import { resolveAssetUrl } from '../config/api';

export function SiteLayout({
  data,
  children,
  modalOpen,
  setModalOpen,
  selectedProject,
  openApplyModal,
}) {
  const { content, projects } = data;
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');

  const currentPath = location.pathname;

  const getActiveNav = () => {
    if (currentPath.startsWith('/projects')) return 'projects';
    if (currentPath.startsWith('/reviews')) return 'reviews';
    if (currentPath.startsWith('/about')) return 'about';
    if (currentPath.startsWith('/contact')) return 'contact';
    if (currentPath.startsWith('/faq')) return 'faq';
    return 'home';
  };
  const activeNav = getActiveNav();

  const handleNavClick = (path, hashId) => {
    setMobileMenuOpen(false);
    if (path && path !== currentPath && !hashId) {
      navigate(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (hashId) {
      if (currentPath !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopy = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const socialLinks = content.footer?.socialLinks || {};
  const socialItems = [
    { label: 'f', title: 'Facebook', url: socialLinks.facebook || '#' },
    { label: 't', title: 'Twitter / X', url: socialLinks.twitter || '#' },
    { label: 'i', title: 'Instagram', url: socialLinks.instagram || '#' },
    { label: 'in', title: 'LinkedIn', url: socialLinks.linkedin || '#' },
  ];

  return (
    <div className="min-h-screen flex bg-white text-slate-900">
      {/* LEFT FIXED SIDEBAR (Desktop) */}
      <aside className="hidden lg:flex flex-col justify-between w-[240px] shrink-0 border-r border-slate-100 bg-white sticky top-0 h-screen z-30">
        <div>
          <div
            onClick={() => handleNavClick('/')}
            className="px-6 py-5 border-b border-slate-100 cursor-pointer"
          >
            <h1 className="text-lg font-extrabold text-[#162F7A] leading-tight">
              {content.branding.siteName}
            </h1>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#D48817] uppercase mt-0.5">
              {content.branding.siteSubtitle}
            </p>
          </div>

          <div className="px-4 pt-6">
            <p className="px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3">
              MAIN MENU
            </p>
            <nav className="space-y-1.5">
              {[
                { key: 'home', label: 'Home', path: '/', Icon: Home },
                { key: 'projects', label: 'Projects', path: '/projects', Icon: Folder },
                { key: 'about', label: 'About', path: '/about', Icon: Info },
                { key: 'contact', label: 'Contact', path: '/contact', Icon: Phone },
              ].map(({ key, label, path, hashId, Icon }) => {
                const active = activeNav === key;
                return (
                  <button
                    key={key}
                    onClick={() => handleNavClick(path, hashId)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white shadow-md shadow-orange-200'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-[#162F7A]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      {label}
                    </span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="px-6 py-5 border-t border-slate-100 text-center">
          <p className="text-[11px] text-slate-400 leading-relaxed">{content.branding.copyrightText}</p>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* TOP STICKY HEADER */}
        <header className="sticky top-0 z-30 h-[72px] bg-white/95 backdrop-blur border-b border-slate-100 px-4 sm:px-8 flex items-center justify-between relative overflow-hidden">
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-12">
            <AshokaChakraWatermark className="w-40 h-40 opacity-[0.06]" />
          </div>

          <div
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 relative z-10 cursor-pointer"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <BrandLogo logoUrl={content.branding.logoUrl} className="w-10 h-10" />
            <div>
              <span className="block text-base font-extrabold text-[#162F7A] leading-tight">
                {content.branding.siteName}
              </span>
              <span className="block text-[10px] font-bold tracking-[0.14em] text-[#D48817] uppercase">
                {content.branding.siteSubtitle}
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 relative z-10">
            {[
              { key: 'home', label: 'HOME', path: '/' },
              { key: 'projects', label: 'PROJECTS', path: '/projects' },
              { key: 'reviews', label: 'REVIEWS', path: '/reviews' },
              { key: 'about', label: 'ABOUT', path: '/about' },
              { key: 'contact', label: 'CONTACT', path: '/contact' },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.path, item.hashId)}
                className={`text-xs font-bold tracking-wider py-1 transition-colors border-b-2 ${
                  activeNav === item.key
                    ? 'text-[#FF7B29] border-[#FF7B29]'
                    : 'text-[#162F7A] border-transparent hover:text-[#FF7B29]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('/faq')}
              className={`text-xs font-bold tracking-wider py-1 transition-colors border-b-2 ${
                activeNav === 'faq'
                  ? 'text-[#FF7B29] border-[#FF7B29]'
                  : 'text-[#162F7A] border-transparent hover:text-[#FF7B29]'
              }`}
            >
              FAQ
            </button>
          </nav>

          <button
            onClick={() => handleNavClick('/projects')}
            className="relative z-10 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-200 hover:opacity-95 transition"
          >
            Get Started
          </button>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1 z-20">
            {[
              { key: 'home', label: 'Home', path: '/' },
              { key: 'projects', label: 'Projects', path: '/projects' },
              { key: 'reviews', label: 'Reviews', path: '/reviews' },
              { key: 'about', label: 'About', path: '/about' },
              { key: 'contact', label: 'Contact', path: '/contact' },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.path, item.hashId)}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-600"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('/faq')}
              className="block w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-orange-50"
            >
              FAQ
            </button>
          </div>
        )}

        {/* PAGE CONTENT */}
        <main className="flex-1">{children}</main>

        {/* REUSABLE DARK FOOTER */}
        <footer className="bg-[#0A101F] text-white relative overflow-hidden">
          <div className="h-1 tricolor-bar" />
          <div className="max-w-6xl mx-auto px-4 sm:px-10 py-14 grid md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Col 1 */}
            <div className="lg:col-span-3 space-y-5">
              <div className="w-14 h-14 rounded-xl bg-white p-2 flex items-center justify-center">
                <BrandLogo logoUrl={content.branding.logoUrl} className="w-full h-full" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{content.footer.description}</p>
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900/80">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
                  <AshokaEmblem className="w-6 h-7" />
                </div>
                <span className="text-[10px] font-extrabold tracking-wider text-slate-200 uppercase leading-tight">
                  {content.footer.govBadgeText}
                </span>
              </div>
            </div>

            {/* Col 2 */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-extrabold text-[#FF9933] mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li>
                  <button onClick={() => handleNavClick('/')} className="hover:text-white">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('/projects')} className="hover:text-white">
                    Projects
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('/', 'certifications')} className="hover:text-white">
                    Documents
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('/reviews')} className="hover:text-white">
                    Reviews
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('/contact')} className="hover:text-white">
                    Contact
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('/about')} className="hover:text-white">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick('/faq')} className="hover:text-white">
                    FAQ
                  </button>
                </li>
              </ul>

              <h4 className="text-sm font-extrabold text-[#FF9933] mt-7 mb-3">Follow Us</h4>
              <div className="flex items-center gap-2">
                {socialItems.map((soc) => (
                  <a
                    key={soc.title}
                    href={soc.url}
                    target={soc.url !== '#' ? '_blank' : undefined}
                    rel="noreferrer"
                    title={soc.title}
                    className="w-8 h-8 rounded-lg border border-slate-700 bg-slate-900 flex items-center justify-center text-xs text-slate-300 hover:border-slate-500 hover:text-white"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Col 3 */}
            <div className="lg:col-span-4 space-y-3.5 text-xs">
              <h4 className="text-sm font-extrabold text-emerald-400 mb-4">Contact Us</h4>
              <a
                href={`mailto:${content.contactSection.emailAddress}`}
                className="flex items-start gap-2.5 text-slate-300 hover:text-white"
              >
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="break-all">{content.contactSection.emailAddress}</span>
              </a>
              <a
                href={content.footer.websiteUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 text-slate-300 hover:text-white"
              >
                <Globe className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="break-all">{content.footer.websiteUrl}</span>
              </a>
              <div className="flex items-center justify-between gap-2 text-slate-300">
                <a href={`tel:${content.contactSection.callNumber}`} className="flex items-center gap-2.5 hover:text-white">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  Call: {content.contactSection.callNumber}
                </a>
                <button
                  onClick={() => handleCopy(content.contactSection.callNumber, 'call')}
                  className="text-slate-400 hover:text-white"
                  title="Copy phone"
                >
                  {copiedKey === 'call' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <a
                href={content.footer.whatsappUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-emerald-400 font-semibold hover:underline"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {content.contactSection.whatsappNumber}</span>
              </a>
              <a
                href={content.footer.telegramSupportUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white"
              >
                <Send className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Telegram Support ({content.contactSection.telegramHandle})</span>
              </a>
              <div className="flex items-center justify-between gap-2 text-amber-400 font-semibold">
                <span className="flex items-center gap-2.5 break-all">
                  <Wallet className="w-4 h-4 shrink-0" />
                  {content.footer.upiId}
                </span>
                <button
                  onClick={() => handleCopy(content.footer.upiId, 'upi')}
                  className="text-slate-400 hover:text-white shrink-0"
                  title="Copy UPI ID"
                >
                  {copiedKey === 'upi' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{content.footer.address}</span>
              </div>
            </div>

            {/* Col 4: Scan to Connect */}
            <div className="lg:col-span-3 space-y-4">
              <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 text-center">
                <h4 className="text-sm font-extrabold text-white">Scan to Connect</h4>
                <p className="text-[11px] text-slate-400 mt-1 mb-4">
                  Use any UPI app to pay or scan to quickly get in touch.
                </p>
                {content.footer.upiQrUrl ? (
                  <div className="bg-white rounded-2xl p-3">
                    <img src={resolveAssetUrl(content.footer.upiQrUrl)} alt="UPI QR" className="w-36 h-36 mx-auto object-contain" />
                    <p className="text-[10px] text-slate-500 mt-2 break-all">UPI ID: {content.footer.upiId}</p>
                  </div>
                ) : (
                  <UpiQrFallback upiId={content.footer.upiId} upiName={content.footer.upiName} />
                )}
              </div>

              <a
                href={content.footer.telegramChannelUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#0088CC] hover:bg-[#0077B5] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition"
              >
                <Send className="w-4 h-4" />
                {content.footer.telegramChannelBtnText}
              </a>
            </div>
          </div>

          <div className="border-t border-slate-800 px-4 sm:px-10 py-5 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <span>{content.branding.copyrightText}</span>
            <div className="flex items-center gap-6">
              <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-white">
                Terms of Service
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* FLOATING BOTTOM-RIGHT BUTTONS */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3">
        <button
          onClick={() => openApplyModal(null)}
          className="px-5 py-3 rounded-full bg-gradient-to-r from-[#0099E5] to-[#0077CC] text-white font-bold text-xs sm:text-sm shadow-xl hover:opacity-95 flex items-center gap-2 transition"
        >
          <Send className="w-4 h-4" />
          {content.footer.floatingSendDetailsText}
        </button>

        <a
          href={content.footer.telegramChannelUrl || '#'}
          target="_blank"
          rel="noreferrer"
          className="relative px-5 py-3 rounded-full bg-gradient-to-r from-[#00A8E8] to-[#0088CC] text-white font-bold text-xs sm:text-sm shadow-xl hover:opacity-95 flex items-center gap-2 transition"
        >
          <Users className="w-4 h-4" />
          {content.footer.floatingJoinChannelText}
          <span className="absolute -top-0.5 right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
        </a>
      </div>

      <ApplicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedProject={selectedProject}
        projects={projects}
      />

      <FaqModal isOpen={faqOpen} onClose={() => setFaqOpen(false)} faqs={content.faqs} />
    </div>
  );
}
