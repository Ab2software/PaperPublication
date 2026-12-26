import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  Receipt,
  Image as ImageIcon,
  Copy,
  Check,
  Trash2,
  ExternalLink,
  MessageCircle,
  Calendar,
  X,
} from 'lucide-react';
import api from '../api';
import { resolveAssetUrl, APP_ENV } from '../../config/api';

export function ApplicationDetailPage({ refresh }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isDev = APP_ENV === 'development';
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const [zoomOpen, setZoomOpen] = useState(false);

  const fetchDetail = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/admin/applications/${id}`);
      setApp(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load application details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const handleStatusChange = async (status) => {
    try {
      const res = await api.patch(`/admin/applications/${id}`, { status });
      setApp(res.data);
      if (refresh) refresh();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this application permanently?')) return;
    await api.delete(`/admin/applications/${id}`);
    if (refresh) refresh();
    navigate('/admin');
  };

  const handleCopy = (val, key) => {
    navigator.clipboard?.writeText(val || '');
    setCopied(key);
    setTimeout(() => setCopied(''), 1800);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
        Loading application details...
      </div>
    );
  }

  if (error || !app) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
        <p className="text-sm font-bold text-red-600">{error || 'Application not found'}</p>
        <button
          onClick={() => navigate('/admin')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-700"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Applications
        </button>
      </div>
    );
  }

  const fullAddress =
    [app.streetAddress, app.city, app.state].filter(Boolean).join(', ') +
    (app.postalCode ? ` - ${app.postalCode}` : '') +
    (app.country ? `, ${app.country}` : '');

  const screenshotSrc = resolveAssetUrl(app.paymentScreenshotUrl);
  const cleanPhone = (app.phone || '').replace(/[^0-9]/g, '');

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => navigate('/admin')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#162F7A] hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Applications
        </button>

        <div className="flex items-center gap-3">
          <select
            value={app.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-extrabold bg-white text-slate-800"
          >
            <option value="pending">Pending</option>
            <option value="contacted">Contacted</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          {isDev && (
            <button
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Header Summary Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-[#162F7A]">{app.fullName}</h1>
            {app.orderId && (
              <span className="px-3 py-1 rounded-full bg-orange-50 text-[#FF7B29] text-xs font-extrabold">
                {app.orderId}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Submitted: {new Date(app.createdAt).toLocaleString()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {cleanPhone && (
            <>
              <a
                href={`https://wa.me/${cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href={`tel:${app.phone}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#162F7A] text-white text-xs font-bold hover:bg-[#10235e]"
              >
                <Phone className="w-3.5 h-3.5" />
                Call
              </a>
            </>
          )}
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Applicant + Address + Project */}
        <div className="lg:col-span-7 space-y-6">
          {/* Customer Info */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h2 className="text-sm font-extrabold text-[#162F7A] uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4 text-[#FF7B29]" />
              Applicant Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase">FULL NAME</p>
                <p className="font-bold text-slate-900 mt-0.5">{app.fullName}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">PHONE NUMBER</p>
                  <p className="font-bold text-slate-900 mt-0.5">{app.phone}</p>
                </div>
                <button
                  onClick={() => handleCopy(app.phone, 'phone')}
                  className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500"
                >
                  {copied === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <div className="sm:col-span-2 p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                  <Mail className="w-3 h-3" /> EMAIL ADDRESS
                </p>
                <p className="font-bold text-slate-900 mt-0.5 break-all">{app.email || 'Not provided'}</p>
              </div>
            </div>
          </div>

          {/* Full Delivery Address */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h2 className="text-sm font-extrabold text-[#162F7A] uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF7B29]" />
              Delivery Address
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="sm:col-span-2 p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase">STREET ADDRESS</p>
                <p className="font-bold text-slate-900 mt-0.5">{app.streetAddress || 'Not provided'}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase">CITY</p>
                <p className="font-bold text-slate-900 mt-0.5">{app.city || '-'}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase">STATE</p>
                <p className="font-bold text-slate-900 mt-0.5">{app.state || '-'}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase">POSTAL CODE</p>
                <p className="font-bold text-slate-900 mt-0.5">{app.postalCode || '-'}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase">COUNTRY</p>
                <p className="font-bold text-slate-900 mt-0.5">{app.country || 'India'}</p>
              </div>
              {fullAddress && (
                <div className="sm:col-span-2 p-3.5 rounded-xl bg-orange-50/60 border border-orange-100 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold text-orange-600 uppercase">COMPLETE ADDRESS</p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">{fullAddress}</p>
                  </div>
                  <button
                    onClick={() => handleCopy(fullAddress, 'addr')}
                    className="p-1.5 rounded-lg bg-white border border-orange-200 text-slate-600 shrink-0"
                  >
                    {copied === 'addr' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Project & Message */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h2 className="text-sm font-extrabold text-[#162F7A] uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#FF7B29]" />
              Project &amp; Notes
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase">PROJECT TITLE</p>
                <p className="font-bold text-[#162F7A] mt-0.5">{app.projectTitle || '-'}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase">REGISTRATION FEE</p>
                <p className="font-bold text-emerald-700 mt-0.5">{app.fee || '-'}</p>
              </div>
              {app.message && (
                <div className="sm:col-span-2 p-3.5 rounded-xl bg-slate-50">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">MESSAGE</p>
                  <p className="text-xs text-slate-700 mt-1 whitespace-pre-wrap">{app.message}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Payment UTR & Screenshot */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h2 className="text-sm font-extrabold text-[#162F7A] uppercase tracking-wider flex items-center gap-2">
              <Receipt className="w-4 h-4 text-[#FF7B29]" />
              Payment Verification
            </h2>

            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-[#162F7A] uppercase">UTR / TRANSACTION ID</p>
                <p className="text-sm font-extrabold text-slate-900 mt-0.5 break-all">
                  {app.utrNumber || 'Not submitted'}
                </p>
              </div>
              {app.utrNumber && (
                <button
                  onClick={() => handleCopy(app.utrNumber, 'utr')}
                  className="p-2 rounded-lg bg-white border border-blue-200 text-slate-600 shrink-0"
                >
                  {copied === 'utr' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-slate-500" />
                  Payment Screenshot
                </p>
                {screenshotSrc && (
                  <a
                    href={screenshotSrc}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                  >
                    Open Full <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {screenshotSrc ? (
                <div
                  onClick={() => setZoomOpen(true)}
                  className="cursor-pointer rounded-2xl border border-slate-200 bg-slate-50 p-3 hover:border-orange-300 transition"
                >
                  <img
                    src={screenshotSrc}
                    alt="Payment Screenshot"
                    className="w-full max-h-96 object-contain rounded-xl mx-auto"
                  />
                  <p className="text-center text-[11px] text-slate-400 mt-2">Click image to zoom</p>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-xs text-slate-400">
                  No payment screenshot uploaded
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Zoom */}
      {zoomOpen && screenshotSrc && (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-3xl w-full bg-white rounded-2xl p-4">
            <button
              onClick={() => setZoomOpen(false)}
              className="absolute top-3 right-3 p-2 rounded-xl bg-slate-100 hover:bg-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={screenshotSrc} alt="Payment Screenshot Full" className="max-h-[82vh] mx-auto object-contain rounded-xl" />
          </div>
        </div>
      )}
    </div>
  );
}
