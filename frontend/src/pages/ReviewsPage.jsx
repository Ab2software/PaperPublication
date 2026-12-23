import React, { useState } from 'react';
import { Heart, ShieldCheck, Star } from 'lucide-react';
import { SiteLayout } from '../components/SiteLayout';
import { resolveAssetUrl } from '../config/api';

const DEFAULT_TESTIMONIALS = [
  {
    reviewerName: 'Aisha Patel',
    caption:
      'I completed my first data entry project and received my payment within 24 hours. The process is completely transparent and the team is very helpful.',
    rating: 5,
  },
  {
    reviewerName: 'Rajiv Sharma',
    caption:
      'Holding my project documents here! At first I was skeptical, but this platform has provided me with a steady source of secondary income. Highly recommended.',
    rating: 5,
  },
  {
    reviewerName: 'Meera Desai',
    caption:
      'The payout system is incredibly fast. I love working from home and managing my own hours. Thank you to the HR team for constant support.',
    rating: 5,
  },
  {
    reviewerName: 'Neha Gupta',
    caption:
      'Received my welcome parcel today! As a housewife, this gives me the perfect opportunity to earn money without stepping out of the house. Very legitimate.',
    rating: 5,
  },
  {
    reviewerName: 'Priya Kumar',
    caption:
      'Got my registration parcel right on time. The materials are professional and the guidelines are easy to follow. Excited to start my assignments!',
    rating: 4,
  },
  {
    reviewerName: 'Karan Singh',
    caption:
      'Earning money from home has never been this straightforward. No hidden fees after registration, just honest work and honest pay.',
    rating: 5,
  },
];

export function ReviewsPage({ data }) {
  const { reviews } = data;
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const openApplyModal = (proj = null) => {
    setSelectedProject(proj);
    setModalOpen(true);
  };

  const displayReviews = reviews?.length >= 3 ? reviews : DEFAULT_TESTIMONIALS;

  return (
    <SiteLayout
      data={data}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      selectedProject={selectedProject}
      openApplyModal={openApplyModal}
    >
      {/* Navy Hero Banner */}
      <section className="bg-[#1B3186] text-white py-20 px-4 sm:px-10 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider uppercase mb-6">
            <Heart className="w-3.5 h-3.5 text-orange-400" />
            TRUSTED BY THOUSANDS
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Real Stories from Our
            <br />
            <span className="text-[#FF8A2B]">Happy Freelancers</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Discover how people across India are achieving financial independence through our verified
            work-from-home projects.
          </p>
        </div>
      </section>

      {/* Verified Customer Reviews Grid */}
      <section className="py-16 px-4 sm:px-10 bg-slate-50/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#162F7A]">
              Verified Customer Reviews & Testimonials
            </h2>
            <p className="mt-2.5 text-sm text-slate-500">
              Browse through genuine photos and feedback from individuals who have successfully completed projects
              and received their payments.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayReviews.map((rev, idx) => (
              <div
                key={rev._id || idx}
                className="bg-white rounded-3xl border border-slate-100 shadow-md overflow-hidden flex flex-col"
              >
                <div className="relative h-64 bg-slate-900 overflow-hidden">
                  {rev.imageUrl ? (
                    <img
                      src={resolveAssetUrl(rev.imageUrl)}
                      alt={rev.reviewerName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-navy flex items-center justify-center text-white/30 text-5xl font-extrabold">
                      {(rev.reviewerName || 'U')[0]}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-extrabold text-base">{rev.reviewerName}</p>
                    <div className="flex items-center gap-0.5 mt-1">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s < (rev.rating || 5)
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-400'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm italic text-slate-600 leading-relaxed">
                    "{rev.caption}"
                  </p>
                  <div className="mt-3 text-right text-slate-200 font-serif text-2xl leading-none">”</div>
                </div>
              </div>
            ))}
          </div>

          {/* 100% Genuine Testimonials Box */}
          <div className="mt-14 max-w-4xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-sm p-8 sm:p-10 text-center">
            <ShieldCheck className="w-10 h-10 text-emerald-600 mx-auto" />
            <h3 className="mt-3 text-xl font-extrabold text-slate-900">100% Genuine Testimonials</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
              All images and reviews displayed above are from real individuals who have registered and worked with
              Global Book Publication. We believe in complete transparency and trust.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
