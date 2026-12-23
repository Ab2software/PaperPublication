import React, { useState } from 'react';
import { Search, MessageCircle, Phone } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { ProjectCard } from '../components/ProjectCard';
import { AshokaChakraWatermark } from '../components/Graphics';

export function ProjectsPage({ data }) {
  const { content, projects } = data;
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const openApplyModal = (proj = null) => {
    setSelectedProject(proj);
    setModalOpen(true);
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SiteLayout
      data={data}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      selectedProject={selectedProject}
      openApplyModal={openApplyModal}
    >
      <section className="relative py-14 px-4 sm:px-10 bg-gradient-to-b from-slate-50 via-white to-slate-50/40 overflow-hidden min-h-[75vh]">
        <div className="pointer-events-none absolute right-6 top-8">
          <AshokaChakraWatermark className="w-56 h-56 opacity-[0.07]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#162F7A] leading-tight">
              Available
              <br />
              Handwriting Projects
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Choose from our current work-from-home handwriting and book typing projects. Each project includes
              an advance salary payment and flexible deadlines.
            </p>

            {/* Search Bar */}
            <div className="mt-7 max-w-xl mx-auto relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects by title or description..."
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {/* Guidance links */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
              <span className="text-slate-500 font-medium">Need guidance?</span>
              <a
                href={content.footer.whatsappUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-emerald-600 hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                {content.contactSection.whatsappNumber}
              </a>
              <span className="text-slate-300">|</span>
              <a
                href={`tel:${content.contactSection.callNumber}`}
                className="inline-flex items-center gap-1.5 font-bold text-[#162F7A] hover:underline"
              >
                <Phone className="w-4 h-4" />
                {content.contactSection.callNumber}
              </a>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj) => (
              <ProjectCard key={proj._id || proj.title} proj={proj} onApply={openApplyModal} />
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <p className="text-center text-sm text-slate-500 mt-10">No projects matched "{query}".</p>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
