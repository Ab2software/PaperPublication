const mongoose = require('mongoose');

const SiteContentSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    branding: {
      siteName: { type: String, default: 'Global Book' },
      siteSubtitle: { type: String, default: 'PUBLICATION' },
      logoUrl: { type: String, default: '' },
      copyrightText: { type: String, default: '© 2026 Global Book Publication. All rights reserved.' },
    },
    hero: {
      badgeText: { type: String, default: 'GOVT. OF INDIA VERIFIED PLATFORM' },
      titleLine1: { type: String, default: 'Global Book Publication' },
      titleLine2: { type: String, default: '– Handwriting Jobs' },
      titleLine3: { type: String, default: '|| Official website' },
      cardHeading: { type: String, default: 'GLOBAL BOOK PUBLICATION' },
      cardBullets: {
        type: [String],
        default: [
          'Start a simple and structured handwriting project from home 🏠',
          '🎁 Easy work with clear instructions Complete project details shared before start',
        ],
      },
      earningsTitle: {
        type: String,
        default: 'Earn ₹25,000–₹35,000 from home. Register today and get started in 10 minutes.',
      },
      parcelDescription: {
        type: String,
        default:
          'Our company will send you a parcel through courier containing novels, blank sheets, and pens. Simply copy from the novel onto the sheets in your own handwriting.',
      },
      noticeText: {
        type: String,
        default:
          'Global Book Publication – official website for work from home handwriting and book typing projects. View available projects, eligibility, registration process and support information.',
      },
      helpLabel: { type: String, default: 'NEED HELP? CONNECT WITH US' },
      telegramBtnText: { type: String, default: 'Chat on Telegram' },
      applyBtnText: { type: String, default: 'Apply now' },
      learnMoreBtnText: { type: String, default: 'Learn More' },
    },
    handwritingWork: {
      eyebrow: { type: String, default: 'HANDWRITING PROJECT WORK' },
      title: { type: String, default: 'Work-from-Home Handwriting Projects with Global Book Publication' },
      description: {
        type: String,
        default:
          'Start a simple and structured handwriting project from home. We share complete project details before you begin, so you always know exactly what to expect — with clear instructions, flexible deadlines, and proper support at every step.',
      },
      ctaText: { type: String, default: 'Start your work-from-home journey' },
      limitedText: { type: String, default: 'Limited entries open' },
      features: [
        {
          icon: String,
          color: String,
          title: String,
          description: String,
        },
      ],
      advanceSalary: {
        title: { type: String, default: 'Advance Salary' },
        subtitle: { type: String, default: 'GUARANTEED EARNINGS' },
        description: {
          type: String,
          default:
            'Earn between ₹25,000 to ₹35,000 per month working from the comfort of your home. Payments are processed securely and transparently.',
        },
        bullets: [String],
        footerText: { type: String, default: '100% GENUINE PAYMENT PROCESS' },
      },
      easyRegistration: {
        title: { type: String, default: 'Easy Registration' },
        subtitle: { type: String, default: 'GOVT. VERIFIED PROCESS' },
        description: {
          type: String,
          default:
            'Join thousands of verified workers. A refundable registration fee applies to ensure genuine applicants and prevent spam.',
        },
        bullets: [String],
        footerText: { type: String, default: 'SAFE, SECURE & TRANSPARENT' },
      },
    },
    aboutCompany: {
      badgeText: { type: String, default: 'ABOUT US' },
      title: { type: String, default: 'Our Company' },
      description: {
        type: String,
        default:
          'Global Book Publication is a trusted cornerstone of the Indian publishing landscape. We empower thousands of individuals nationwide by providing verified, reliable, and highly rewarding work-from-home opportunities.',
      },
      highlights: [
        {
          icon: String,
          color: String,
          title: String,
          description: String,
        },
      ],
      hqImageUrl: { type: String, default: '' },
      hqTitle: { type: String, default: 'Headquarters' },
      hqLocation: { type: String, default: 'New Delhi, India' },
    },
    founder: {
      title: { type: String, default: 'Meet Our Founder' },
      name: { type: String, default: 'Vijay Kumar Patil' },
      role: { type: String, default: 'Founder & CEO, Global Book Publication' },
      photoUrl: { type: String, default: '' },
      badgeTitle: { type: String, default: 'Visionary' },
      badgeSubtitle: { type: String, default: 'Leadership' },
      bioParagraphs: [String],
      stats: [
        {
          value: String,
          label: String,
        },
      ],
    },
    whyChoose: {
      title: { type: String, default: 'Why Choose Global Book Publication?' },
      subtitle: {
        type: String,
        default:
          'We provide genuine work-from-home opportunities with transparent processes and guaranteed payments.',
      },
      cards: [
        {
          title: String,
          description: String,
          theme: String,
          icon: String,
        },
      ],
    },
    certificationsSection: {
      orgTitle: { type: String, default: 'GOVERNMENT OF INDIA' },
      orgSubtitle: { type: String, default: 'VERIFIED ORGANIZATION' },
      motto: { type: String, default: 'SATYAMEV JAYATE' },
      badgeText: { type: String, default: '100% VERIFIED & AUTHENTIC' },
      title: { type: String, default: 'Government Verified Certifications' },
      subtitle: {
        type: String,
        default:
          'Trusted by the Government of India. We operate with complete transparency and hold all necessary legal registrations to provide a secure work-from-home platform.',
      },
    },
    projectsSection: {
      title: { type: String, default: 'Handwriting & Book Typing Projects' },
      subtitle: {
        type: String,
        default: 'Browse our work-from-home handwriting and book typing projects. Register karo aur 10–15 minutes mein',
      },
      ctaText: { type: String, default: 'Apply now' },
    },
    reviewsSection: {
      title: { type: String, default: 'Customers Review' },
      subtitle: {
        type: String,
        default: 'See what our successful earners have to say about their experience with Global Book Publication.',
      },
    },
    contactSection: {
      eyebrow: { type: String, default: 'CUSTOMER SUPPORT' },
      title: { type: String, default: 'Contact & Support – Global Book Publication' },
      subtitle: {
        type: String,
        default:
          'Handwriting projects, registration, payment ya delivery se jude kisi bhi sawal ke liye support team se WhatsApp, Telegram, call ya email ke zariye sampark karein.',
      },
      whatsappNumber: { type: String, default: '+91 8905234079' },
      telegramHandle: { type: String, default: '@Anita_kumari_GBP' },
      callNumber: { type: String, default: '+91 8905234079' },
      emailAddress: { type: String, default: 'support@globalbookpublication.com' },
      whatsappBtnText: { type: String, default: 'WhatsApp par baat karein' },
    },
    footer: {
      description: {
        type: String,
        default:
          'Govt. of India verified platform empowering individuals to work from home through book typing projects. Earn while you learn with guaranteed payments.',
      },
      govBadgeText: { type: String, default: 'GOVT. APPROVED & VERIFIED' },
      websiteUrl: { type: String, default: 'https://globalbookpublication.com/' },
      upiId: { type: String, default: 'vishnusaini37535@okaxis' },
      upiName: { type: String, default: 'Vishnu Saini' },
      upiQrUrl: { type: String, default: '' },
      address: {
        type: String,
        default: 'B-1/E-7, Mohan Co-operative Industrial Estate, Badarpur, New Delhi – 110044, India',
      },
      telegramChannelBtnText: { type: String, default: 'Join Official Telegram Channel' },
      telegramChannelUrl: { type: String, default: 'https://t.me/Anita_kumari_GBP' },
      telegramSupportUrl: { type: String, default: 'https://t.me/Anita_kumari_GBP' },
      whatsappUrl: { type: String, default: 'https://wa.me/918905234079' },
      socialLinks: {
        facebook: { type: String, default: '#' },
        twitter: { type: String, default: '#' },
        instagram: { type: String, default: '#' },
        linkedin: { type: String, default: '#' },
      },
      floatingSendDetailsText: { type: String, default: 'Send Details' },
      floatingJoinChannelText: { type: String, default: 'Join Channel' },
    },
    faqs: [
      {
        question: String,
        answer: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteContent', SiteContentSchema);
