import React, { useEffect, useState } from 'react';
import { Routes, Route, useMatch, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Sparkles,
  FileText,
  Building2,
  UserCheck,
  Award,
  ShieldCheck,
  FolderKanban,
  Star,
  PhoneCall,
  HelpCircle,
  Inbox,
  LogOut,
  ExternalLink,
  CheckCircle2,
  Lock,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import api from './api';
import { SectionsEditor } from './components/SectionsEditor';
import {
  ProjectsManager,
  CertificationsManager,
  ReviewsManager,
  ApplicationsManager,
} from './components/CrudManagers';
import { ApplicationDetailPage } from './components/ApplicationDetailPage';

const NAV_ITEMS = [
  { key: 'applications', label: 'Applications', Icon: Inbox, group: 'MANAGE' },
  { key: 'projects', label: 'Projects', Icon: FolderKanban, group: 'MANAGE' },
  { key: 'certifications', label: 'Certifications', Icon: ShieldCheck, group: 'MANAGE' },
  { key: 'reviews', label: 'Customer Reviews', Icon: Star, group: 'MANAGE' },
  { key: 'branding', label: 'Branding & Logo', Icon: LayoutDashboard, group: 'WEBSITE CONTENT' },
  { key: 'hero', label: 'Hero & Main Card', Icon: Sparkles, group: 'WEBSITE CONTENT' },
  { key: 'handwriting-work', label: 'Work & Salary Cards', Icon: FileText, group: 'WEBSITE CONTENT' },
  { key: 'about', label: 'About & HQ', Icon: Building2, group: 'WEBSITE CONTENT' },
  { key: 'founder', label: 'Meet Our Founder', Icon: UserCheck, group: 'WEBSITE CONTENT' },
  { key: 'why-choose', label: 'Why Choose Us', Icon: Award, group: 'WEBSITE CONTENT' },
  { key: 'contact-footer', label: 'Contact, Footer & UPI', Icon: PhoneCall, group: 'WEBSITE CONTENT' },
  { key: 'faqs', label: 'FAQs', Icon: HelpCircle, group: 'WEBSITE CONTENT' },
];

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('gbp_admin_token') || '');
  const [email, setEmail] = useState('admin@globalbookpublication.com');
  const [password, setPassword] = useState('Admin@123');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('hero');
  const [content, setContent] = useState(null);
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [applications, setApplications] = useState([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);

  const loadAll = async () => {
    try {
      const [cRes, pRes, certRes, rRes, aRes] = await Promise.all([
        api.get('/admin/content'),
        api.get('/admin/projects'),
        api.get('/admin/certifications'),
        api.get('/admin/reviews'),
        api.get('/admin/applications'),
      ]);
      setContent(cRes.data);
      setProjects(pRes.data);
      setCertifications(certRes.data);
      setReviews(rRes.data);
      setApplications(aRes.data);
    } catch (err) {
      if (err.response?.status === 401) {
        setToken('');
      }
    }
  };

  useEffect(() => {
    if (token) {
      loadAll();
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('gbp_admin_token', res.data.token);
      setToken(res.data.token);
    } catch (err) {
      const serverMsg = err.response?.data?.message;
      const status = err.response?.status;
      if (serverMsg) {
        setLoginError(serverMsg);
      } else if (status === 500 || status === 502 || status === 504) {
        setLoginError('Backend server is not running on port 5001. Please start backend (`cd backend && npm run dev`).');
      } else {
        setLoginError('Login failed. Make sure backend is running on port 5001.');
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('gbp_admin_token');
    setToken('');
  };

  const handleSaveContent = async () => {
    setSaving(true);
    try {
      const res = await api.put('/admin/content', content);
      setContent(res.data);
      setToast('Website content saved successfully!');
      setTimeout(() => setToast(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFF9F2] via-white to-[#F3FAF4] p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />
          <div className="p-8">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF7B29] flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-extrabold text-[#162F7A]">Admin Control Panel</h1>
              <p className="text-xs text-slate-500 mt-1">Global Book Publication</p>
            </div>

            {loginError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">{loginError}</div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <button
                type="submit"
                disabled={loggingIn}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white font-bold text-sm shadow-md hover:opacity-95 disabled:opacity-60"
              >
                {loggingIn ? 'Signing in...' : 'Sign In to Admin'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const activeNavItem = NAV_ITEMS.find((i) => i.key === activeTab);
  const isDetailRoute = useMatch('/admin/applications/:id');
  const navigate = useNavigate();

  const SidebarContent = () => (
    <>
      <div>
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-extrabold text-[#162F7A]">Global Book</h1>
            <p className="text-[10px] font-bold tracking-[0.15em] text-[#D48817] uppercase">ADMIN CONTROL</p>
          </div>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-5">
          {['MANAGE', 'WEBSITE CONTENT'].map((group) => (
            <div key={group}>
              <p className="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-2">{group}</p>
              <div className="space-y-1">
                {NAV_ITEMS.filter((i) => i.group === group).map(({ key, label, Icon }) => {
                  const active = activeTab === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setActiveTab(key);
                        setMobileSidebarOpen(false);
                        if (isDetailRoute) navigate('/admin');
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                        active
                          ? 'bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white shadow-md shadow-orange-200'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[#162F7A]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        {label}
                      </span>
                      {key === 'applications' && applications.length > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                            active ? 'bg-white/25 text-white' : 'bg-orange-100 text-orange-600'
                          }`}
                        >
                          {applications.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-slate-100 space-y-2">
        <a
          href="/"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-[#162F7A] hover:bg-slate-50"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          View Live Website
        </a>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50"
        >
          <LogOut className="w-3.5 h-3.5" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Sidebar (Toggleable On/Off) */}
      {desktopSidebarOpen && (
        <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-slate-200 flex-col justify-between sticky top-0 h-screen overflow-y-auto">
          <SidebarContent />
        </aside>
      )}

      {/* Mobile Slide-over Sidebar Backdrop & Drawer */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col justify-between overflow-y-auto transform transition-transform duration-200 lg:hidden ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Responsive Top Bar with Sidebar On/Off Toggle */}
        <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
              aria-label="Toggle mobile sidebar"
            >
              {mobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setDesktopSidebarOpen(!desktopSidebarOpen)}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              title={desktopSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
            >
              {desktopSidebarOpen ? (
                <>
                  <PanelLeftClose className="w-4 h-4" />
                  <span>Hide Menu</span>
                </>
              ) : (
                <>
                  <PanelLeftOpen className="w-4 h-4" />
                  <span>Show Menu</span>
                </>
              )}
            </button>
            <h2 className="text-sm sm:text-base font-extrabold text-[#162F7A] truncate">
              {activeNavItem?.label || 'Admin Panel'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-[#162F7A] hover:bg-slate-50"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live Site</span>
            </a>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl w-full">
          {toast && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {toast}
            </div>
          )}

          {isDetailRoute ? (
            <Routes>
              <Route path="applications/:id" element={<ApplicationDetailPage refresh={loadAll} />} />
            </Routes>
          ) : (
            <>
              {activeTab === 'applications' && <ApplicationsManager applications={applications} refresh={loadAll} />}
              {activeTab === 'projects' && <ProjectsManager projects={projects} refresh={loadAll} />}
              {activeTab === 'certifications' && (
                <CertificationsManager certifications={certifications} refresh={loadAll} />
              )}
              {activeTab === 'reviews' && <ReviewsManager reviews={reviews} refresh={loadAll} />}

              {['branding', 'hero', 'handwriting-work', 'about', 'founder', 'why-choose', 'contact-footer', 'faqs'].includes(
                activeTab
              ) && (
                <SectionsEditor
                  content={content}
                  setContent={setContent}
                  onSave={handleSaveContent}
                  saving={saving}
                  sectionTab={activeTab}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
