import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { PaymentPage } from './pages/PaymentPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import AdminApp from './admin/AdminApp';
import { useSiteData } from './hooks/useSiteData';
import './index.css';

function RootRouter() {
  const data = useSiteData();
  return (
    <Routes>
      <Route path="/" element={<App data={data} />} />
      <Route path="/projects" element={<ProjectsPage data={data} />} />
      <Route path="/projects/:id" element={<ProjectDetailPage data={data} />} />
      <Route path="/payment/:id" element={<PaymentPage data={data} />} />
      <Route path="/reviews" element={<ReviewsPage data={data} />} />
      <Route path="/about" element={<AboutPage data={data} />} />
      <Route path="/contact" element={<ContactPage data={data} />} />
      <Route path="/faq" element={<FaqPage data={data} />} />
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <RootRouter />
    </BrowserRouter>
  </React.StrictMode>
);
