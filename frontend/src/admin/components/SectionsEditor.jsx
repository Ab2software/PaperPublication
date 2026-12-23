import React, { useState } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { ImageUploadField } from './ImageUploadField';

function Input({ label, value, onChange, textarea = false, rows = 3 }) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-700 mb-1.5">{label}</label>
      {textarea ? (
        <textarea
          rows={rows}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      ) : (
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      )}
    </div>
  );
}

export function SectionsEditor({ content, setContent, onSave, saving, sectionTab }) {
  if (!content) return null;

  const updatePath = (section, field, value) => {
    setContent((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#162F7A] capitalize">
            Edit {sectionTab.replace('-', ' ')}
          </h2>
          <p className="text-xs text-slate-500">Changes reflect immediately on the live website after saving.</p>
        </div>
        <button
          onClick={onSave}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF7B29] to-[#FF9B3D] text-white font-bold text-sm shadow-md hover:opacity-95 inline-flex items-center gap-2 disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {sectionTab === 'branding' && (
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Site Name" value={content.branding.siteName} onChange={(v) => updatePath('branding', 'siteName', v)} />
          <Input label="Site Subtitle" value={content.branding.siteSubtitle} onChange={(v) => updatePath('branding', 'siteSubtitle', v)} />
          <div className="sm:col-span-2">
            <ImageUploadField label="Brand Logo (optional)" value={content.branding.logoUrl} onChange={(v) => updatePath('branding', 'logoUrl', v)} />
          </div>
          <div className="sm:col-span-2">
            <Input label="Copyright Text" value={content.branding.copyrightText} onChange={(v) => updatePath('branding', 'copyrightText', v)} />
          </div>
        </div>
      )}

      {sectionTab === 'hero' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Top Verified Badge Text" value={content.hero.badgeText} onChange={(v) => updatePath('hero', 'badgeText', v)} />
            <Input label="Main Card Heading" value={content.hero.cardHeading} onChange={(v) => updatePath('hero', 'cardHeading', v)} />
            <Input label="Title Line 1" value={content.hero.titleLine1} onChange={(v) => updatePath('hero', 'titleLine1', v)} />
            <Input label="Title Line 2" value={content.hero.titleLine2} onChange={(v) => updatePath('hero', 'titleLine2', v)} />
            <Input label="Title Line 3" value={content.hero.titleLine3} onChange={(v) => updatePath('hero', 'titleLine3', v)} />
            <Input label="Help Label" value={content.hero.helpLabel} onChange={(v) => updatePath('hero', 'helpLabel', v)} />
          </div>

          <Input
            label="Card Bullet Points (one per line)"
            textarea
            rows={3}
            value={(content.hero.cardBullets || []).join('\n')}
            onChange={(v) => updatePath('hero', 'cardBullets', v.split('\n'))}
          />
          <Input label="Earnings Headline" value={content.hero.earningsTitle} onChange={(v) => updatePath('hero', 'earningsTitle', v)} />
          <Input label="Parcel Description" textarea value={content.hero.parcelDescription} onChange={(v) => updatePath('hero', 'parcelDescription', v)} />
          <Input label="Official Notice Box Text" textarea value={content.hero.noticeText} onChange={(v) => updatePath('hero', 'noticeText', v)} />
          <div className="grid sm:grid-cols-3 gap-4">
            <Input label="Telegram Button Text" value={content.hero.telegramBtnText} onChange={(v) => updatePath('hero', 'telegramBtnText', v)} />
            <Input label="Apply Button Text" value={content.hero.applyBtnText} onChange={(v) => updatePath('hero', 'applyBtnText', v)} />
            <Input label="Learn More Button Text" value={content.hero.learnMoreBtnText} onChange={(v) => updatePath('hero', 'learnMoreBtnText', v)} />
          </div>
        </div>
      )}

      {sectionTab === 'handwriting-work' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Eyebrow" value={content.handwritingWork.eyebrow} onChange={(v) => updatePath('handwritingWork', 'eyebrow', v)} />
            <Input label="CTA Button Text" value={content.handwritingWork.ctaText} onChange={(v) => updatePath('handwritingWork', 'ctaText', v)} />
            <div className="sm:col-span-2">
              <Input label="Section Title" value={content.handwritingWork.title} onChange={(v) => updatePath('handwritingWork', 'title', v)} />
            </div>
            <div className="sm:col-span-2">
              <Input label="Section Description" textarea value={content.handwritingWork.description} onChange={(v) => updatePath('handwritingWork', 'description', v)} />
            </div>
            <Input label="Limited Entries Label" value={content.handwritingWork.limitedText} onChange={(v) => updatePath('handwritingWork', 'limitedText', v)} />
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-slate-800 mb-3">4 Feature Cards</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {(content.handwritingWork.features || []).map((feat, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                  <Input
                    label={`Card ${idx + 1} Title`}
                    value={feat.title}
                    onChange={(v) => {
                      const next = [...content.handwritingWork.features];
                      next[idx] = { ...next[idx], title: v };
                      updatePath('handwritingWork', 'features', next);
                    }}
                  />
                  <Input
                    label="Description"
                    textarea
                    rows={2}
                    value={feat.description}
                    onChange={(v) => {
                      const next = [...content.handwritingWork.features];
                      next[idx] = { ...next[idx], description: v };
                      updatePath('handwritingWork', 'features', next);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-3">
              <h3 className="text-sm font-extrabold text-emerald-800">Advance Salary Card</h3>
              <Input
                label="Title"
                value={content.handwritingWork.advanceSalary.title}
                onChange={(v) => updatePath('handwritingWork', 'advanceSalary', { ...content.handwritingWork.advanceSalary, title: v })}
              />
              <Input
                label="Subtitle"
                value={content.handwritingWork.advanceSalary.subtitle}
                onChange={(v) => updatePath('handwritingWork', 'advanceSalary', { ...content.handwritingWork.advanceSalary, subtitle: v })}
              />
              <Input
                label="Description"
                textarea
                rows={2}
                value={content.handwritingWork.advanceSalary.description}
                onChange={(v) => updatePath('handwritingWork', 'advanceSalary', { ...content.handwritingWork.advanceSalary, description: v })}
              />
              <Input
                label="Bullets (one per line)"
                textarea
                rows={3}
                value={(content.handwritingWork.advanceSalary.bullets || []).join('\n')}
                onChange={(v) => updatePath('handwritingWork', 'advanceSalary', { ...content.handwritingWork.advanceSalary, bullets: v.split('\n') })}
              />
              <Input
                label="Footer Text"
                value={content.handwritingWork.advanceSalary.footerText}
                onChange={(v) => updatePath('handwritingWork', 'advanceSalary', { ...content.handwritingWork.advanceSalary, footerText: v })}
              />
            </div>

            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 space-y-3">
              <h3 className="text-sm font-extrabold text-blue-800">Easy Registration Card</h3>
              <Input
                label="Title"
                value={content.handwritingWork.easyRegistration.title}
                onChange={(v) => updatePath('handwritingWork', 'easyRegistration', { ...content.handwritingWork.easyRegistration, title: v })}
              />
              <Input
                label="Subtitle"
                value={content.handwritingWork.easyRegistration.subtitle}
                onChange={(v) => updatePath('handwritingWork', 'easyRegistration', { ...content.handwritingWork.easyRegistration, subtitle: v })}
              />
              <Input
                label="Description"
                textarea
                rows={2}
                value={content.handwritingWork.easyRegistration.description}
                onChange={(v) => updatePath('handwritingWork', 'easyRegistration', { ...content.handwritingWork.easyRegistration, description: v })}
              />
              <Input
                label="Bullets (one per line)"
                textarea
                rows={3}
                value={(content.handwritingWork.easyRegistration.bullets || []).join('\n')}
                onChange={(v) => updatePath('handwritingWork', 'easyRegistration', { ...content.handwritingWork.easyRegistration, bullets: v.split('\n') })}
              />
              <Input
                label="Footer Text"
                value={content.handwritingWork.easyRegistration.footerText}
                onChange={(v) => updatePath('handwritingWork', 'easyRegistration', { ...content.handwritingWork.easyRegistration, footerText: v })}
              />
            </div>
          </div>
        </div>
      )}

      {sectionTab === 'about' && (
        <div className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Badge Text" value={content.aboutCompany.badgeText} onChange={(v) => updatePath('aboutCompany', 'badgeText', v)} />
            <Input label="Title" value={content.aboutCompany.title} onChange={(v) => updatePath('aboutCompany', 'title', v)} />
            <div className="sm:col-span-2">
              <Input label="Description" textarea value={content.aboutCompany.description} onChange={(v) => updatePath('aboutCompany', 'description', v)} />
            </div>
            <Input label="HQ Caption Title" value={content.aboutCompany.hqTitle} onChange={(v) => updatePath('aboutCompany', 'hqTitle', v)} />
            <Input label="HQ Location" value={content.aboutCompany.hqLocation} onChange={(v) => updatePath('aboutCompany', 'hqLocation', v)} />
            <div className="sm:col-span-2">
              <ImageUploadField label="Headquarters Photo" value={content.aboutCompany.hqImageUrl} onChange={(v) => updatePath('aboutCompany', 'hqImageUrl', v)} />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {(content.aboutCompany.highlights || []).map((hl, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <Input
                  label={`Highlight ${idx + 1} Title`}
                  value={hl.title}
                  onChange={(v) => {
                    const next = [...content.aboutCompany.highlights];
                    next[idx] = { ...next[idx], title: v };
                    updatePath('aboutCompany', 'highlights', next);
                  }}
                />
                <Input
                  label="Description"
                  textarea
                  rows={2}
                  value={hl.description}
                  onChange={(v) => {
                    const next = [...content.aboutCompany.highlights];
                    next[idx] = { ...next[idx], description: v };
                    updatePath('aboutCompany', 'highlights', next);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {sectionTab === 'founder' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Section Heading" value={content.founder.title} onChange={(v) => updatePath('founder', 'title', v)} />
            <Input label="Founder Name" value={content.founder.name} onChange={(v) => updatePath('founder', 'name', v)} />
            <Input label="Founder Role" value={content.founder.role} onChange={(v) => updatePath('founder', 'role', v)} />
            <div className="grid grid-cols-2 gap-2">
              <Input label="Badge Title" value={content.founder.badgeTitle} onChange={(v) => updatePath('founder', 'badgeTitle', v)} />
              <Input label="Badge Subtitle" value={content.founder.badgeSubtitle} onChange={(v) => updatePath('founder', 'badgeSubtitle', v)} />
            </div>
            <div className="sm:col-span-2">
              <ImageUploadField label="Founder Photo" value={content.founder.photoUrl} onChange={(v) => updatePath('founder', 'photoUrl', v)} />
            </div>
          </div>
          <Input
            label="Bio Paragraphs (separate paragraphs with a blank line)"
            textarea
            rows={6}
            value={(content.founder.bioParagraphs || []).join('\n\n')}
            onChange={(v) => updatePath('founder', 'bioParagraphs', v.split('\n\n'))}
          />
          <div className="grid sm:grid-cols-2 gap-4">
            {(content.founder.stats || []).map((st, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 grid grid-cols-2 gap-3">
                <Input
                  label="Stat Value"
                  value={st.value}
                  onChange={(v) => {
                    const next = [...content.founder.stats];
                    next[idx] = { ...next[idx], value: v };
                    updatePath('founder', 'stats', next);
                  }}
                />
                <Input
                  label="Stat Label"
                  value={st.label}
                  onChange={(v) => {
                    const next = [...content.founder.stats];
                    next[idx] = { ...next[idx], label: v };
                    updatePath('founder', 'stats', next);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {sectionTab === 'why-choose' && (
        <div className="space-y-4">
          <Input label="Section Title" value={content.whyChoose.title} onChange={(v) => updatePath('whyChoose', 'title', v)} />
          <Input label="Section Subtitle" textarea rows={2} value={content.whyChoose.subtitle} onChange={(v) => updatePath('whyChoose', 'subtitle', v)} />
          <div className="grid sm:grid-cols-2 gap-4">
            {(content.whyChoose.cards || []).map((card, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <Input
                  label={`Card ${idx + 1} Title`}
                  value={card.title}
                  onChange={(v) => {
                    const next = [...content.whyChoose.cards];
                    next[idx] = { ...next[idx], title: v };
                    updatePath('whyChoose', 'cards', next);
                  }}
                />
                <Input
                  label="Description"
                  textarea
                  rows={2}
                  value={card.description}
                  onChange={(v) => {
                    const next = [...content.whyChoose.cards];
                    next[idx] = { ...next[idx], description: v };
                    updatePath('whyChoose', 'cards', next);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {sectionTab === 'contact-footer' && (
        <div className="space-y-5">
          <h3 className="text-sm font-extrabold text-slate-800">Contact & Support Section</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Eyebrow" value={content.contactSection.eyebrow} onChange={(v) => updatePath('contactSection', 'eyebrow', v)} />
            <Input label="Title" value={content.contactSection.title} onChange={(v) => updatePath('contactSection', 'title', v)} />
            <div className="sm:col-span-2">
              <Input label="Subtitle" textarea rows={2} value={content.contactSection.subtitle} onChange={(v) => updatePath('contactSection', 'subtitle', v)} />
            </div>
            <Input label="WhatsApp Number" value={content.contactSection.whatsappNumber} onChange={(v) => updatePath('contactSection', 'whatsappNumber', v)} />
            <Input label="Telegram Handle" value={content.contactSection.telegramHandle} onChange={(v) => updatePath('contactSection', 'telegramHandle', v)} />
            <Input label="Call Number" value={content.contactSection.callNumber} onChange={(v) => updatePath('contactSection', 'callNumber', v)} />
            <Input label="Email Address" value={content.contactSection.emailAddress} onChange={(v) => updatePath('contactSection', 'emailAddress', v)} />
            <Input label="WhatsApp Button Text" value={content.contactSection.whatsappBtnText} onChange={(v) => updatePath('contactSection', 'whatsappBtnText', v)} />
          </div>

          <h3 className="text-sm font-extrabold text-slate-800 pt-4 border-t border-slate-100">Footer, UPI & Floating Buttons</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Input label="Footer Description" textarea rows={2} value={content.footer.description} onChange={(v) => updatePath('footer', 'description', v)} />
            </div>
            <Input label="Govt Badge Text" value={content.footer.govBadgeText} onChange={(v) => updatePath('footer', 'govBadgeText', v)} />
            <Input label="Website URL" value={content.footer.websiteUrl} onChange={(v) => updatePath('footer', 'websiteUrl', v)} />
            <Input label="UPI ID" value={content.footer.upiId} onChange={(v) => updatePath('footer', 'upiId', v)} />
            <Input label="UPI Account Name" value={content.footer.upiName} onChange={(v) => updatePath('footer', 'upiName', v)} />
            <div className="sm:col-span-2">
              <ImageUploadField label="UPI QR Code Image" value={content.footer.upiQrUrl} onChange={(v) => updatePath('footer', 'upiQrUrl', v)} />
            </div>
            <div className="sm:col-span-2">
              <Input label="Office Address" textarea rows={2} value={content.footer.address} onChange={(v) => updatePath('footer', 'address', v)} />
            </div>
            <Input label="WhatsApp Link URL" value={content.footer.whatsappUrl} onChange={(v) => updatePath('footer', 'whatsappUrl', v)} />
            <Input label="Telegram Support URL" value={content.footer.telegramSupportUrl} onChange={(v) => updatePath('footer', 'telegramSupportUrl', v)} />
            <Input label="Telegram Channel URL" value={content.footer.telegramChannelUrl} onChange={(v) => updatePath('footer', 'telegramChannelUrl', v)} />
            <Input label="Telegram Channel Button Text" value={content.footer.telegramChannelBtnText} onChange={(v) => updatePath('footer', 'telegramChannelBtnText', v)} />
            <Input label="Floating Left Button Text" value={content.footer.floatingSendDetailsText} onChange={(v) => updatePath('footer', 'floatingSendDetailsText', v)} />
            <Input label="Floating Right Button Text" value={content.footer.floatingJoinChannelText} onChange={(v) => updatePath('footer', 'floatingJoinChannelText', v)} />
          </div>

          <h3 className="text-sm font-extrabold text-slate-800 pt-4 border-t border-slate-100">Social Media Links</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Facebook URL"
              value={content.footer.socialLinks?.facebook}
              onChange={(v) =>
                updatePath('footer', 'socialLinks', { ...(content.footer.socialLinks || {}), facebook: v })
              }
            />
            <Input
              label="Twitter / X URL"
              value={content.footer.socialLinks?.twitter}
              onChange={(v) =>
                updatePath('footer', 'socialLinks', { ...(content.footer.socialLinks || {}), twitter: v })
              }
            />
            <Input
              label="Instagram URL"
              value={content.footer.socialLinks?.instagram}
              onChange={(v) =>
                updatePath('footer', 'socialLinks', { ...(content.footer.socialLinks || {}), instagram: v })
              }
            />
            <Input
              label="LinkedIn URL"
              value={content.footer.socialLinks?.linkedin}
              onChange={(v) =>
                updatePath('footer', 'socialLinks', { ...(content.footer.socialLinks || {}), linkedin: v })
              }
            />
          </div>
        </div>
      )}

      {sectionTab === 'faqs' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-xs text-slate-500">Manage questions shown in the FAQ modal.</p>
            <button
              type="button"
              onClick={() =>
                setContent((prev) => ({
                  ...prev,
                  faqs: [...(prev.faqs || []), { question: 'New Question', answer: 'Answer here' }],
                }))
              }
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add FAQ
            </button>
          </div>
          {(content.faqs || []).map((faq, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-400">FAQ #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    setContent((prev) => ({
                      ...prev,
                      faqs: prev.faqs.filter((_, i) => i !== idx),
                    }))
                  }
                  className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <Input
                label="Question"
                value={faq.question}
                onChange={(v) => {
                  const next = [...content.faqs];
                  next[idx] = { ...next[idx], question: v };
                  setContent((prev) => ({ ...prev, faqs: next }));
                }}
              />
              <Input
                label="Answer"
                textarea
                rows={2}
                value={faq.answer}
                onChange={(v) => {
                  const next = [...content.faqs];
                  next[idx] = { ...next[idx], answer: v };
                  setContent((prev) => ({ ...prev, faqs: next }));
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
