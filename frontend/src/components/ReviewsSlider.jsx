import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { AshokaChakraWatermark } from './Graphics';
import { resolveAssetUrl } from '../config/api';

export function ReviewsSlider({ content, reviews }) {
  const [reviewIdx, setReviewIdx] = useState(0);
  const safeReviews = reviews?.length ? reviews : [{ reviewerName: 'Verified Earner', caption: '50% Advance Payment Received' }];
  const currentReview = safeReviews[reviewIdx % safeReviews.length];

  return (
    <section id="reviews" className="relative py-16 px-4 sm:px-10 bg-white overflow-hidden">
      <div className="pointer-events-none absolute -left-16 bottom-12">
        <AshokaChakraWatermark className="w-56 h-56 opacity-[0.06]" />
      </div>
      <div className="pointer-events-none absolute -right-16 bottom-12">
        <AshokaChakraWatermark className="w-56 h-56 opacity-[0.06]" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#162F7A]">
          {content.reviewsSection.title} ⭐
        </h2>
        <p className="mt-2 text-sm text-slate-500 max-w-xl mx-auto">{content.reviewsSection.subtitle}</p>

        <div className="mt-10 relative rounded-3xl bg-white border border-slate-100 shadow-xl overflow-hidden">
          <div className="h-1.5 tricolor-border-top" />
          <div className="p-8 sm:p-12 flex items-center justify-between gap-4">
            <button
              onClick={() => setReviewIdx((prev) => (prev - 1 + safeReviews.length) % safeReviews.length)}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white shadow-sm flex items-center justify-center text-slate-600 hover:bg-slate-50 shrink-0"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 flex flex-col items-center">
              {currentReview?.imageUrl ? (
                <img
                  src={resolveAssetUrl(currentReview.imageUrl)}
                  alt={currentReview.reviewerName}
                  className="max-h-[460px] rounded-2xl shadow-lg object-contain border border-slate-200 bg-black"
                />
              ) : (
                <div className="w-full max-w-xs rounded-2xl bg-slate-950 text-white p-5 shadow-xl text-left space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                    <span>{currentReview?.reviewerName || 'Verified Earner'}</span>
                    <span className="text-emerald-400 font-bold">Verified Payment</span>
                  </div>
                  <div className="bg-purple-600 text-white text-xs p-3 rounded-xl rounded-br-none ml-6">
                    Your 50% advance payment is processed!
                  </div>
                  <div className="bg-white text-slate-900 rounded-xl p-3 text-center">
                    <CheckCircle2 className="w-7 h-7 text-emerald-500 mx-auto" />
                    <p className="text-sm font-extrabold mt-1">Payment Successful</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{currentReview?.caption}</p>
                  </div>
                </div>
              )}
              <p className="mt-4 text-sm font-bold text-[#162F7A]">{currentReview?.reviewerName}</p>
              <p className="text-xs text-slate-500">{currentReview?.caption}</p>

              <div className="mt-4 flex items-center gap-1.5">
                {safeReviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setReviewIdx(i)}
                    aria-label={`Go to review ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === reviewIdx % safeReviews.length
                        ? 'w-6 bg-[#FF7B29]'
                        : 'w-2 bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={() => setReviewIdx((prev) => (prev + 1) % safeReviews.length)}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white shadow-sm flex items-center justify-center text-slate-600 hover:bg-slate-50 shrink-0"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
