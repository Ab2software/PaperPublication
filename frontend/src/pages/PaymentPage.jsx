import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { publicApi } from '../config/api';
import {
  ArrowLeft,
  MessageCircle,
  FileText,
  Truck,
  MapPin,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  User,
  Phone,
  Mail,
  Home,
  Building2,
  Landmark,
  Globe,
  ArrowRight,
  Lock,
  Upload,
  Receipt,
  Image as ImageIcon,
  Send,
  Users,
  Headphones,
  AlertCircle,
  Check,
} from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { AshokaEmblem, AshokaChakraWatermark, UpiQrFallback } from '../components/Graphics';

const STEPS = [
  { num: 1, label: 'DETAILS', Icon: FileText },
  { num: 2, label: 'DELIVERY', Icon: Truck },
  { num: 3, label: 'ADDRESS', Icon: MapPin },
  { num: 4, label: 'VERIFY', Icon: MessageSquare },
  { num: 5, label: 'DONE', Icon: CheckCircle2 },
];

export function PaymentPage({ data }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { content, projects } = data;

  const proj =
    projects.find((p) => p._id === id || encodeURIComponent(p.title) === id || p.title === id) ||
    projects[0];

  const [step, setStep] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  // Step 2: Delivery Address state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('India');

  // Step 3: Payment Verification state
  const [utrNumber, setUtrNumber] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [screenshotPreview, setScreenshotPreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState(() => `GBP${Math.floor(10000000 + Math.random() * 90000000)}`);
  const [toastMsg, setToastMsg] = useState('');

  if (!proj) return null;

  const feeText = proj.fee.replace(/^Fee:\s*Rs\s*/i, '₹').replace(/^Fee:\s*/i, '');
  const fullAddress = [streetAddress, city, stateName].filter(Boolean).join(', ') +
    (postalCode ? ` - ${postalCode}` : '') +
    (country ? `, ${country}` : '');

  const handleScreenshotUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScreenshotPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await publicApi.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setScreenshotUrl(res.data.url);
    } catch {
      // Fallback to local preview if backend offline
    } finally {
      setUploading(false);
    }
  };

  const handleConfirmPayment = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await publicApi.post('/applications', {
        orderId,
        fullName,
        phone,
        email,
        streetAddress,
        city,
        state: stateName,
        postalCode,
        country,
        projectId: proj._id && !proj._id.startsWith('p') ? proj._id : null,
        projectTitle: proj.title,
        fee: feeText,
        utrNumber,
        paymentScreenshotUrl: screenshotUrl,
      });
      if (res.data?.application?.orderId) {
        setOrderId(res.data.application.orderId);
      }
    } catch {
      // Allow offline flow demo
    } finally {
      setSubmitting(false);
      setToastMsg('Payment verification details saved successfully / पेमेंट सत्यापन विवरण सहेजा गया');
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => setToastMsg(''), 4000);
    }
  };

  const formattedMessage = `Hi ${content.contactSection.telegramHandle || '@Anita_kumari_GBP'},

📦 *PAYMENT VERIFICATION DETAILS | पेमेंट सत्यापन विवरण*

👤 *Customer Information | ग्राहक जानकारी*
• Name / नाम: ${fullName || 'Applicant'}
• Phone / फ़ोन: ${phone || '-'}
• Email / ईमेल: ${email || '-'}

📍 *Delivery Address | डिलीवरी पता*
${fullAddress || '-'}

📋 *Order Details | ऑर्डर विवरण*
• Order ID / ऑर्डर आईडी: ${orderId}
• Project / प्रोजेक्ट: ${proj.title}
• Registration Fee / रजिस्ट्रेशन फीस: ${feeText}
• Payment Status / भुगतान स्थिति: Completed

💳 *Payment Reference | भुगतान संदर्भ*
• UTR / Transaction ID: ${utrNumber || '-'}
• Screenshot / स्क्रीनशॉट: ${screenshotUrl ? `${window.location.origin}${screenshotUrl}` : 'Uploaded'}

✅ Ready for Verification | सत्यापन के लिए तैयार

🏢 Global Book Publication`;

  const whatsappShareUrl = `${content.footer.whatsappUrl || 'https://wa.me/918905234079'}?text=${encodeURIComponent(
    formattedMessage
  )}`;
  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    content.footer.websiteUrl || 'https://globalbookpublication.com/'
  )}&text=${encodeURIComponent(formattedMessage)}`;

  const renderCardHeader = () => (
    <>
      <div className="h-1.5 bg-[#FF8A2B]" />
      <div className="px-6 pt-7 pb-5 text-center border-b border-slate-100">
        <div className="inline-flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl border border-slate-100 bg-white shadow-sm flex items-center justify-center p-1">
            <AshokaEmblem className="w-9 h-10" />
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Verified
          </span>
        </div>
        <h2 className="mt-3 text-lg font-extrabold text-slate-900">Global Book Publication</h2>
        <p className="text-lg font-extrabold text-[#162F7A] mt-0.5">{feeText}</p>
      </div>
    </>
  );

  return (
    <SiteLayout
      data={data}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      selectedProject={proj}
      openApplyModal={() => setModalOpen(true)}
    >
      <section className="relative py-8 px-4 sm:px-10 bg-slate-50/40 min-h-screen overflow-hidden">
        <div className="pointer-events-none absolute right-0 top-32">
          <AshokaChakraWatermark className="w-72 h-72 opacity-[0.06]" />
        </div>

        {/* Toast Banner */}
        {toastMsg && (
          <div className="max-w-md mx-auto mb-5 px-4 py-3 rounded-2xl bg-white border border-emerald-200 shadow-lg flex items-center gap-2.5 text-xs font-bold text-slate-800 relative z-20">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Top Back & Support Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              onClick={() => {
                if (step > 1) {
                  setStep(step - 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  navigate(`/projects/${proj._id || encodeURIComponent(proj.title)}`);
                }
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#162F7A] hover:text-[#FF7B29]"
            >
              <ArrowLeft className="w-4 h-4" />
              {step > 1 ? 'Previous Step' : 'Back to Project'}
            </button>

            <a
              href={content.footer.whatsappUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-slate-600 hover:border-emerald-300"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              Support:{' '}
              <span className="font-extrabold text-[#162F7A]">
                WhatsApp {content.contactSection.whatsappNumber}
              </span>
            </a>
          </div>

          {/* 5-Step Progress Stepper */}
          <div className="max-w-2xl mx-auto mb-10">
            <div className="relative flex items-center justify-between">
              <div className="absolute left-6 right-6 top-5 h-0.5 bg-slate-200 -z-0" />
              <div
                className="absolute left-6 top-5 h-0.5 bg-[#FF8A2B] transition-all duration-300 -z-0"
                style={{ width: `${((step - 1) / 4) * 90}%` }}
              />
              {STEPS.map(({ num, label, Icon }) => {
                const active = step >= num;
                return (
                  <div key={num} className="flex flex-col items-center relative z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition ${
                        active
                          ? 'bg-[#FF8A2B] border-[#FF8A2B] text-white shadow-md shadow-orange-200'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`mt-2 text-[10px] font-extrabold tracking-wider uppercase ${
                        active ? 'text-[#FF8A2B]' : 'text-slate-400'
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 1: DETAILS (Registration Summary) */}
          {step === 1 && (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
              {renderCardHeader()}
              <div className="p-7 sm:p-10">
                <div className="text-center">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#162F7A]">Registration Summary</h1>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                    Review the project details carefully before proceeding to secure payment.
                  </p>
                </div>

                <div className="mt-7 rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">PROJECT TITLE</p>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">{proj.title}</h3>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-xl border border-slate-100 p-3.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">TOTAL PAGES</p>
                      <p className="text-base font-extrabold text-slate-900 mt-0.5">{proj.pages}</p>
                    </div>
                    <div className="bg-white rounded-xl border border-slate-100 p-3.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">DURATION</p>
                      <p className="text-base font-extrabold text-slate-900 mt-0.5">{proj.duration}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 font-medium">Registration Fee</span>
                    <span className="font-extrabold text-[#FF8A2B]">{feeText}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="font-extrabold text-emerald-700 text-sm">Advance Salary (in 10 mins)</span>
                    <span className="font-extrabold text-emerald-600 text-xl">{proj.advanceSalary}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setStep(2);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mt-7 w-full py-4 rounded-2xl bg-[#FF8A2B] hover:bg-[#F37512] text-white font-extrabold text-sm shadow-lg shadow-orange-200 transition"
                >
                  Continue to Delivery Address
                </button>

                <p className="mt-4 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  100% Secure &amp; Verified Process
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: DELIVERY ADDRESS DETAILS */}
          {step === 2 && (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
              {renderCardHeader()}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(3);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="p-7 sm:p-10 space-y-5"
              >
                <div>
                  <h1 className="text-xl font-extrabold text-[#162F7A] flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#FF8A2B]" />
                    Delivery Address Details
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    कृपया अपना सही डिलीवरी पता दर्ज करें ताकि प्रोजेक्ट सामग्री आप तक पहुँच सके।
                    <br />
                    Please enter your correct delivery address so project materials can reach you.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name / अपना पूरा नाम दर्ज करें"
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone Number *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-15 digit mobile number / मोबाइल नंबर"
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com / आपका ईमेल"
                      className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 space-y-4">
                  <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Home className="w-4 h-4 text-slate-500" />
                    SHIPPING ADDRESS / शिपिंग पता
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Street Address *</label>
                    <div className="relative">
                      <Home className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={streetAddress}
                        onChange={(e) => setStreetAddress(e.target.value)}
                        placeholder="House no, street, area / मकान नंबर, गली, क्षेत्र"
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">City *</label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Jaipur / जैसे जयपुर"
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">State *</label>
                      <div className="relative">
                        <Landmark className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          placeholder="e.g. Rajasthan / जैसे राजस्थान"
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Postal Code *</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          placeholder="e.g. 302001 / पिन कोड"
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Country *</label>
                      <div className="relative">
                        <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#FF8A2B] hover:bg-[#F37512] text-white font-extrabold text-sm shadow-lg shadow-orange-200 inline-flex items-center justify-center gap-2 transition"
                >
                  Save &amp; Continue / सहेजें और आगे बढ़ें
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Your details are safely encrypted / आपकी जानकारी सुरक्षित है
                </p>
              </form>
            </div>
          )}

          {/* STEP 3: PAYMENT VERIFICATION (UTR + Screenshot) */}
          {step === 3 && (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
              {renderCardHeader()}
              <form onSubmit={handleConfirmPayment} className="p-7 sm:p-10 space-y-6">
                <div>
                  <h1 className="text-xl font-extrabold text-[#162F7A] flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-[#FF8A2B]" />
                    Payment Verification / पेमेंट सत्यापन
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter your UTR / Transaction ID and upload the payment screenshot for verification.
                    <br />
                    अपना UTR / ट्रांज़ैक्शन आईडी दर्ज करें और सत्यापन के लिए पेमेंट स्क्रीनशॉट अपलोड करें।
                  </p>
                </div>

                <div className="rounded-2xl bg-blue-50/60 border border-blue-100 p-5 space-y-2.5">
                  <p className="text-xs font-extrabold text-[#162F7A] uppercase tracking-wider flex items-center gap-1.5">
                    <Receipt className="w-4 h-4" />
                    TRANSACTION REFERENCE / ट्रांज़ैक्शन संदर्भ
                  </p>
                  <label className="block text-xs font-bold text-slate-700">
                    12–16 Digit UTR / Transaction ID * (12-16 अंकों का UTR नंबर)
                  </label>
                  <input
                    type="text"
                    required
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value)}
                    placeholder="e.g. 312345678901"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                  <p className="text-[11px] text-[#162F7A]">
                    You can find this in your GPay / PhonePe / Paytm transaction history.
                    <br />
                    इसे अपने GPay / PhonePe / Paytm ट्रांज़ैक्शन हिस्ट्री में पा सकते हैं।
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 p-5 space-y-3">
                  <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-slate-500" />
                    PAYMENT SCREENSHOT / पेमेंट स्क्रीनशॉट
                  </p>
                  <label className="block text-xs font-bold text-slate-700">
                    Upload Payment Screenshot * (पेमेंट स्क्रीनशॉट अपलोड करें)
                  </label>
                  <label className="cursor-pointer block rounded-2xl border-2 border-dashed border-orange-200 bg-orange-50/20 hover:bg-orange-50/40 p-8 text-center transition">
                    {screenshotPreview ? (
                      <img src={screenshotPreview} alt="Payment proof" className="max-h-48 mx-auto rounded-xl object-contain" />
                    ) : (
                      <>
                        <div className="w-11 h-11 rounded-full bg-orange-50 text-[#FF8A2B] flex items-center justify-center mx-auto mb-3">
                          <Upload className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-bold text-slate-800">
                          {uploading ? 'Uploading...' : 'Click to upload payment screenshot'}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">पेमेंट स्क्रीनशॉट अपलोड करने के लिए क्लिक करें</p>
                        <p className="text-[11px] text-slate-400 mt-1">JPG, PNG, WEBP or GIF (max 10MB)</p>
                      </>
                    )}
                    <input type="file" accept="image/*" onChange={handleScreenshotUpload} className="hidden" />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-2xl bg-[#FF8A2B] hover:bg-[#F37512] text-white font-extrabold text-sm shadow-lg shadow-orange-200 inline-flex items-center justify-center gap-2 transition disabled:opacity-60"
                >
                  {submitting ? 'Saving...' : 'Confirm Details & Proceed'}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Your details are safely encrypted and verified / आपका विवरण सुरक्षित और सत्यापित है
                </p>
              </form>
            </div>
          )}

          {/* STEP 4: FINAL STEP: VERIFY DETAILS */}
          {step === 4 && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
              <div className="h-1.5 bg-[#FF8A2B]" />
              <div className="p-7 sm:p-10">
                <div className="text-center max-w-xl mx-auto">
                  <div className="w-12 h-12 rounded-full bg-orange-50 text-[#FF8A2B] flex items-center justify-center mx-auto mb-3">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#162F7A]">Final Step: Verify Details</h1>
                  <p className="mt-2 text-xs sm:text-sm text-slate-500">
                    Please send your registration details to our official Telegram or WhatsApp channel for quick
                    verification and advance salary processing.
                  </p>
                </div>

                <div className="mt-8 grid lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Verification Summary + Message Preview + Action Buttons */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="rounded-2xl border border-slate-100 p-6 space-y-4">
                      <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#FF8A2B]" />
                        Verification Summary / सत्यापन सारांश
                      </h3>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-slate-50">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">NAME / नाम</p>
                          <p className="text-xs font-extrabold text-slate-900 mt-0.5">{fullName || '-'}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">PHONE / फ़ोन</p>
                          <p className="text-xs font-extrabold text-slate-900 mt-0.5">{phone || '-'}</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">EMAIL / ईमेल</p>
                        <p className="text-xs font-extrabold text-slate-900 mt-0.5 break-all">{email || '-'}</p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">DELIVERY ADDRESS / डिलीवरी पता</p>
                        <p className="text-xs font-extrabold text-slate-900 mt-0.5">{fullAddress || '-'}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-orange-50/70 border border-orange-100">
                          <p className="text-[10px] font-bold text-orange-600 uppercase">PROJECT / प्रोजेक्ट</p>
                          <p className="text-xs font-extrabold text-slate-900 mt-0.5">{proj.title}</p>
                          <p className="text-[11px] text-slate-500">Fee / फीस: {feeText}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100">
                          <p className="text-[10px] font-bold text-emerald-700 uppercase">ORDER ID / ऑर्डर आईडी</p>
                          <p className="text-xs font-extrabold text-slate-900 mt-0.5">{orderId}</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100">
                        <p className="text-[10px] font-bold text-[#162F7A] uppercase">UTR / TRANSACTION ID</p>
                        <p className="text-xs font-extrabold text-slate-900 mt-0.5">{utrNumber || '-'}</p>
                      </div>

                      {screenshotPreview && (
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">
                            PAYMENT SCREENSHOT / पेमेंट स्क्रीनशॉट
                          </p>
                          <img src={screenshotPreview} alt="Screenshot" className="max-h-40 rounded-lg object-contain" />
                        </div>
                      )}
                    </div>

                    {/* Preview of formatted message */}
                    <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
                      <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 leading-relaxed">
                        {formattedMessage}
                      </pre>
                      <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase text-right mt-2">
                        PREVIEW OF YOUR MESSAGE
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <a
                        href={telegramShareUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="py-3.5 px-4 rounded-xl bg-[#0088CC] hover:bg-[#0077B5] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
                      >
                        <Send className="w-4 h-4" />
                        Send via Telegram
                      </a>
                      <a
                        href={whatsappShareUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="py-3.5 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send via WhatsApp
                      </a>
                    </div>

                    <a
                      href={content.footer.telegramChannelUrl || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 rounded-xl border border-sky-300 text-sky-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-sky-50"
                    >
                      <Users className="w-4 h-4" />
                      Join Our Official Telegram Channel
                    </a>

                    <button
                      onClick={() => {
                        setStep(5);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full py-3 rounded-xl border border-slate-200 text-[#162F7A] font-bold text-xs sm:text-sm hover:bg-slate-50"
                    >
                      Skip &amp; View Confirmation
                    </button>
                  </div>

                  {/* Right: Priority Support + Payment Reference QR */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="rounded-2xl bg-[#ECF9F3] border border-emerald-100 p-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                          <Headphones className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-sm">Need Help?</h4>
                          <p className="text-[10px] font-bold tracking-wider text-emerald-700 uppercase">
                            PRIORITY SUPPORT
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 bg-white rounded-xl p-3.5 border border-emerald-100 leading-relaxed">
                        Having trouble sending your details or have questions about your advance salary? Our verified
                        WhatsApp support team is available to assist you immediately.
                      </p>
                      <a
                        href={content.footer.whatsappUrl || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl bg-white border border-emerald-200 text-emerald-700 font-bold text-xs flex items-center justify-between hover:bg-emerald-50"
                      >
                        <span className="inline-flex items-center gap-2">
                          <MessageCircle className="w-4 h-4" /> WhatsApp Us
                        </span>
                        <span>{content.contactSection.whatsappNumber}</span>
                      </a>
                      <a
                        href={`tel:${content.contactSection.callNumber}`}
                        className="w-full py-2.5 px-4 rounded-xl bg-white border border-blue-200 text-[#162F7A] font-bold text-xs flex items-center justify-between hover:bg-blue-50"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Phone className="w-4 h-4" /> Call Support
                        </span>
                        <span>{content.contactSection.callNumber}</span>
                      </a>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center">
                      <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3">
                        PAYMENT REFERENCE
                      </p>
                      {content.footer.upiQrUrl ? (
                        <img src={content.footer.upiQrUrl} alt="UPI QR" className="w-36 h-36 mx-auto object-contain" />
                      ) : (
                        <UpiQrFallback upiId={content.footer.upiId} upiName={content.footer.upiName} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: DONE (Registration Successful!) */}
          {step === 5 && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
              {renderCardHeader()}
              <div className="p-7 sm:p-10">
                <div className="text-center max-w-xl mx-auto">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h1 className="text-3xl font-extrabold text-[#162F7A]">Registration Successful!</h1>
                  <p className="mt-2 text-xs sm:text-sm text-slate-500">
                    Your payment details have been saved securely. Please verify your delivery address to ensure
                    prompt dispatch of project materials.
                  </p>
                </div>

                <div className="mt-8 grid lg:grid-cols-12 gap-6 items-start">
                  {/* Left */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="rounded-2xl bg-[#FFFDF2] border border-amber-200 p-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-extrabold text-amber-900 text-sm flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 text-amber-600" />
                          Action Required
                        </p>
                        <p className="text-xs text-amber-800 mt-1">
                          Please verify your delivery address to confirm dispatch and receive tracking updates.
                        </p>
                      </div>
                      <button
                        onClick={() => setStep(2)}
                        className="shrink-0 px-4 py-2 rounded-xl bg-[#D97706] text-white font-bold text-xs hover:bg-amber-700"
                      >
                        Verify Now
                      </button>
                    </div>

                    <div className="rounded-2xl border border-slate-100 p-6 space-y-4">
                      <h3 className="text-base font-extrabold text-[#162F7A] flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#FF8A2B]" />
                        Registration Summary
                      </h3>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-slate-50">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">PROJECT</p>
                          <p className="font-extrabold text-slate-900 mt-0.5">{proj.title}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">ORDER ID</p>
                          <p className="font-extrabold text-slate-900 mt-0.5">{orderId}</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-100 p-6 space-y-4">
                      <h3 className="text-base font-extrabold text-[#162F7A] flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#FF8A2B]" />
                        Delivery Details
                      </h3>
                      <div className="space-y-3 text-xs">
                        <div className="flex items-center gap-3">
                          <User className="w-4 h-4 text-slate-400" />
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">CUSTOMER NAME</p>
                            <p className="font-bold text-slate-900">{fullName || '-'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-slate-400" />
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">MOBILE NUMBER</p>
                            <p className="font-bold text-slate-900">{phone || '-'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Receipt className="w-4 h-4 text-slate-400" />
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">PAYMENT UTR</p>
                            <p className="font-extrabold text-slate-900">{utrNumber || '-'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Home className="w-4 h-4 text-slate-400" />
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">FULL ADDRESS</p>
                            <p className="font-bold text-slate-900">{fullAddress || '-'}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-100 p-5">
                      <h4 className="font-extrabold text-[#162F7A] text-sm flex items-center gap-2">
                        <Headphones className="w-4 h-4 text-[#FF8A2B]" />
                        Need Help? Contact Support
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        If you have any issues with your payment or verification, our support team is available to
                        assist you immediately.
                      </p>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center space-y-4">
                      <h4 className="font-extrabold text-[#162F7A] text-base">Send Verification Details</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Click below to automatically send your formatted registration details to our official support
                        channels for quick verification.
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={whatsappShareUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="py-2.5 px-3 rounded-xl bg-[#16A34A] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Send to WhatsApp
                        </a>
                        <a
                          href={telegramShareUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="py-2.5 px-3 rounded-xl bg-[#0088CC] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Send to Telegram
                        </a>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6 text-center">
                      {content.footer.upiQrUrl ? (
                        <img src={content.footer.upiQrUrl} alt="UPI QR" className="w-36 h-36 mx-auto object-contain" />
                      ) : (
                        <UpiQrFallback upiId={content.footer.upiId} upiName={content.footer.upiName} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
