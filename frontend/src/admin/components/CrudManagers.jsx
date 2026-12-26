import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Edit3, Check, Eye } from 'lucide-react';
import api from '../api';
import { resolveAssetUrl, APP_ENV } from '../../config/api';
import { ImageUploadField } from './ImageUploadField';

export function ProjectsManager({ projects, refresh }) {
  const emptyForm = {
    title: '',
    fee: 'Fee: Rs 550',
    description: '',
    pages: 50,
    duration: '7 Days',
    totalSalary: 'Rs 25,000',
    advanceSalary: 'Rs 12,500',
    advanceNote: 'ADVANCE SALARY IN 10-15 MINUTES',
    order: 0,
    isActive: true,
  };
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/admin/projects/${editingId}`, form);
    } else {
      await api.post('/admin/projects', form);
    }
    setForm(emptyForm);
    setEditingId(null);
    refresh();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await api.delete(`/admin/projects/${id}`);
    refresh();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-extrabold text-[#162F7A]">
          {editingId ? 'Edit Project' : 'Add New Handwriting Project'}
        </h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <input
            required
            placeholder="Title (e.g. 50 Pages Handwriting Project)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            required
            placeholder="Fee (e.g. Fee: Rs 550)"
            value={form.fee}
            onChange={(e) => setForm({ ...form, fee: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            type="number"
            required
            placeholder="Pages"
            value={form.pages}
            onChange={(e) => setForm({ ...form, pages: Number(e.target.value) })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            required
            placeholder="Duration (e.g. 7 Days)"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            required
            placeholder="Total Salary (e.g. Rs 25,000)"
            value={form.totalSalary}
            onChange={(e) => setForm({ ...form, totalSalary: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            required
            placeholder="Advance Salary (e.g. Rs 12,500)"
            value={form.advanceSalary}
            onChange={(e) => setForm({ ...form, advanceSalary: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            placeholder="Advance Note"
            value={form.advanceNote}
            onChange={(e) => setForm({ ...form, advanceNote: e.target.value })}
            className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <textarea
            required
            rows={2}
            placeholder="Description..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="sm:col-span-3 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white font-bold text-sm inline-flex items-center gap-2"
          >
            {editingId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {editingId ? 'Update Project' : 'Add Project'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid md:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p._id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-extrabold text-[#162F7A] text-sm">{p.title}</h4>
                <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600 text-xs font-bold">{p.fee}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1.5">{p.description}</p>
              <div className="mt-3 text-xs space-y-1 text-slate-700">
                <p><strong>Pages:</strong> {p.pages} | <strong>Duration:</strong> {p.duration}</p>
                <p><strong>Total:</strong> {p.totalSalary} | <strong>Advance:</strong> {p.advanceSalary}</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  setEditingId(p._id);
                  setForm(p);
                }}
                className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(p._id)} className="p-2 rounded-lg text-red-600 hover:bg-red-50">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CertificationsManager({ certifications, refresh }) {
  const emptyForm = { title: '', description: '', imageUrl: '', order: 0, isActive: true };
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/admin/certifications/${editingId}`, form);
    } else {
      await api.post('/admin/certifications', form);
    }
    setForm(emptyForm);
    setEditingId(null);
    refresh();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this certification?')) return;
    await api.delete(`/admin/certifications/${id}`);
    refresh();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-extrabold text-[#162F7A]">
          {editingId ? 'Edit Certification' : 'Add Government Certification'}
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            required
            placeholder="Certificate Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            required
            placeholder="Short Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <div className="sm:col-span-2">
            <ImageUploadField label="Certificate Image" value={form.imageUrl} onChange={(v) => setForm({ ...form, imageUrl: v })} />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white font-bold text-sm inline-flex items-center gap-2"
          >
            {editingId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {editingId ? 'Update Certification' : 'Add Certification'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((c) => (
          <div key={c._id} className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between">
            <div>
              {c.imageUrl ? (
                <img src={resolveAssetUrl(c.imageUrl)} alt={c.title} className="h-32 w-full object-contain bg-slate-50 rounded-xl p-2" />
              ) : (
                <div className="h-32 bg-slate-50 rounded-xl flex items-center justify-center text-xs text-slate-400">
                  No Image Uploaded
                </div>
              )}
              <h4 className="mt-3 font-extrabold text-[#162F7A] text-sm">{c.title}</h4>
              <p className="text-xs text-slate-500 mt-1">{c.description}</p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={() => {
                  setEditingId(c._id);
                  setForm(c);
                }}
                className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(c._id)} className="p-2 rounded-lg text-red-600 hover:bg-red-50">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewsManager({ reviews, refresh }) {
  const emptyForm = { reviewerName: '', caption: '', imageUrl: '', rating: 5, order: 0, isActive: true };
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/admin/reviews/${editingId}`, form);
    } else {
      await api.post('/admin/reviews', form);
    }
    setForm(emptyForm);
    setEditingId(null);
    refresh();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    await api.delete(`/admin/reviews/${id}`);
    refresh();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-extrabold text-[#162F7A]">
          {editingId ? 'Edit Customer Review' : 'Add Customer Review / Payment Proof'}
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            required
            placeholder="Reviewer Name (e.g. Sunita Rani)"
            value={form.reviewerName}
            onChange={(e) => setForm({ ...form, reviewerName: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            required
            placeholder="Caption (e.g. 50% Advance Payment Received)"
            value={form.caption}
            onChange={(e) => setForm({ ...form, caption: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <div className="sm:col-span-2">
            <ImageUploadField label="Review Screenshot Image" value={form.imageUrl} onChange={(v) => setForm({ ...form, imageUrl: v })} />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white font-bold text-sm inline-flex items-center gap-2"
          >
            {editingId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {editingId ? 'Update Review' : 'Add Review'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reviews.map((r) => (
          <div key={r._id} className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between">
            <div>
              {r.imageUrl ? (
                <img src={resolveAssetUrl(r.imageUrl)} alt={r.reviewerName} className="h-40 w-full object-contain bg-slate-50 rounded-xl p-2" />
              ) : (
                <div className="h-40 bg-slate-900 text-white rounded-xl flex items-center justify-center text-xs p-3 text-center">
                  Default Payment Proof Card ({r.reviewerName})
                </div>
              )}
              <h4 className="mt-3 font-extrabold text-[#162F7A] text-sm">{r.reviewerName}</h4>
              <p className="text-xs text-slate-500 mt-1">{r.caption}</p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={() => {
                  setEditingId(r._id);
                  setForm(r);
                }}
                className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(r._id)} className="p-2 rounded-lg text-red-600 hover:bg-red-50">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ApplicationsManager({ applications, refresh }) {
  const navigate = useNavigate();
  const isDev = APP_ENV === 'development';

  const updateStatus = async (id, status) => {
    await api.patch(`/admin/applications/${id}`, { status });
    refresh();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    await api.delete(`/admin/applications/${id}`);
    refresh();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-extrabold text-[#162F7A]">Applicant Submissions ({applications.length})</h3>
        <p className="text-xs text-slate-500">Leads submitted from Apply Now, Get Started, and Send Details.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Applicant</th>
              <th className="px-5 py-3">Phone / City</th>
              <th className="px-5 py-3">Project</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {applications.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-slate-400 text-xs">
                  No applications submitted yet.
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app._id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-slate-900">{app.fullName}</p>
                    <p className="text-xs text-slate-500">{app.email || 'No email'}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-800">{app.phone}</p>
                    <p className="text-xs text-slate-500">{app.city || '-'}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-[#162F7A] text-xs">{app.projectTitle}</p>
                    {app.orderId && <p className="text-[11px] text-slate-500">Order: {app.orderId}</p>}
                    {app.utrNumber && <p className="text-[11px] font-bold text-emerald-700">UTR: {app.utrNumber}</p>}
                    {app.paymentScreenshotUrl && (
                      <a
                        href={resolveAssetUrl(app.paymentScreenshotUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-blue-600 underline"
                      >
                        View Payment Screenshot
                      </a>
                    )}
                    {app.message && <p className="text-xs text-slate-400 truncate max-w-xs">{app.message}</p>}
                  </td>
                  <td className="px-5 py-3.5">
                    <select
                      value={app.status}
                      onChange={(e) => updateStatus(app._id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                    >
                      <option value="pending">Pending</option>
                      <option value="contacted">Contacted</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => navigate(`/admin/applications/${app._id}`)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold"
                        title="View Full Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Details
                      </button>
                      {isDev && (
                        <button onClick={() => handleDelete(app._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
