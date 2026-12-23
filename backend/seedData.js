const bcrypt = require('bcryptjs');
const SiteContent = require('./models/SiteContent');
const Project = require('./models/Project');
const Certification = require('./models/Certification');
const Review = require('./models/Review');
const AdminUser = require('./models/AdminUser');

async function seedDatabase() {
  // 1. Seed default AdminUser if none exists
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@globalbookpublication.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await AdminUser.create({
      email: adminEmail,
      passwordHash,
      name: 'Super Admin',
    });
    console.log(`Seeded admin user: ${adminEmail}`);
  }

  // 2. Seed SiteContent if missing
  const existingContent = await SiteContent.findOne({ key: 'main' });
  if (!existingContent) {
    await SiteContent.create({
      key: 'main',
      branding: {
        siteName: 'Global Book',
        siteSubtitle: 'PUBLICATION',
        logoUrl: '',
        copyrightText: '© 2026 Global Book Publication. All rights reserved.',
      },
      hero: {
        badgeText: 'GOVT. OF INDIA VERIFIED PLATFORM',
        titleLine1: 'Global Book Publication',
        titleLine2: '– Handwriting Jobs',
        titleLine3: '|| Official website',
        cardHeading: 'GLOBAL BOOK PUBLICATION',
        cardBullets: [
          'Start a simple and structured handwriting project from home 🏠',
          '🎁 Easy work with clear instructions Complete project details shared before start',
        ],
        earningsTitle: 'Earn ₹25,000–₹35,000 from home. Register today and get started in 10 minutes.',
        parcelDescription:
          'Our company will send you a parcel through courier containing novels, blank sheets, and pens. Simply copy from the novel onto the sheets in your own handwriting.',
        noticeText:
          'Global Book Publication – official website for work from home handwriting and book typing projects. View available projects, eligibility, registration process and support information.',
        helpLabel: 'NEED HELP? CONNECT WITH US',
        telegramBtnText: 'Chat on Telegram',
        applyBtnText: 'Apply now',
        learnMoreBtnText: 'Learn More',
      },
      handwritingWork: {
        eyebrow: 'HANDWRITING PROJECT WORK',
        title: 'Work-from-Home Handwriting Projects with Global Book Publication',
        description:
          'Start a simple and structured handwriting project from home. We share complete project details before you begin, so you always know exactly what to expect — with clear instructions, flexible deadlines, and proper support at every step.',
        ctaText: 'Start your work-from-home journey',
        limitedText: 'Limited entries open',
        features: [
          {
            icon: 'book',
            color: 'orange',
            title: 'Clear Instructions',
            description: 'Easy, step-by-step guidance so you always know what to do.',
          },
          {
            icon: 'clipboard',
            color: 'green',
            title: 'Details Shared Upfront',
            description: 'Complete project details are shared before you start.',
          },
          {
            icon: 'clock',
            color: 'blue',
            title: 'Flexible Deadlines',
            description: 'Work at your own pace with deadlines that fit your schedule.',
          },
          {
            icon: 'lifebuoy',
            color: 'amber',
            title: 'Support at Every Step',
            description: 'Dedicated support team available throughout your project.',
          },
        ],
        advanceSalary: {
          title: 'Advance Salary',
          subtitle: 'GUARANTEED EARNINGS',
          description:
            'Earn between ₹25,000 to ₹35,000 per month working from the comfort of your home. Payments are processed securely and transparently.',
          bullets: [
            '50% Advance Payment transferred within 10–15 minutes',
            'Direct bank transfer via NEFT/IMPS/UPI',
            'Remaining 50% paid upon project submission',
          ],
          footerText: '100% GENUINE PAYMENT PROCESS',
        },
        easyRegistration: {
          title: 'Easy Registration',
          subtitle: 'GOVT. VERIFIED PROCESS',
          description:
            'Join thousands of verified workers. A refundable registration fee applies to ensure genuine applicants and prevent spam.',
          bullets: [
            'One-time registration fee (100% Refundable)',
            'Fee merged and refunded with advance salary',
            'No hidden charges or subsequent deductions',
          ],
          footerText: 'SAFE, SECURE & TRANSPARENT',
        },
      },
      aboutCompany: {
        badgeText: 'ABOUT US',
        title: 'Our Company',
        description:
          'Global Book Publication is a trusted cornerstone of the Indian publishing landscape. We empower thousands of individuals nationwide by providing verified, reliable, and highly rewarding work-from-home opportunities.',
        highlights: [
          {
            icon: 'building',
            color: 'blue',
            title: 'Established 1978',
            description: 'Over 4 decades of excellence in the publication industry.',
          },
          {
            icon: 'award',
            color: 'amber',
            title: 'ISO 9001:2015',
            description: 'Certified for maintaining international quality management standards.',
          },
          {
            icon: 'shield',
            color: 'green',
            title: 'Govt. Verified',
            description: 'A registered and fully compliant platform under the Govt. of India.',
          },
        ],
        hqImageUrl: '',
        hqTitle: 'Headquarters',
        hqLocation: 'New Delhi, India',
      },
      founder: {
        title: 'Meet Our Founder',
        name: 'Vijay Kumar Patil',
        role: 'Founder & CEO, Global Book Publication',
        photoUrl: '',
        badgeTitle: 'Visionary',
        badgeSubtitle: 'Leadership',
        bioParagraphs: [
          'With over two decades of visionary leadership in the Indian publishing and data management sector, Vijay Kumar Patil founded Global Book Publication with a singular mission: to empower individuals across India through legitimate, transparent, and rewarding work-from-home opportunities.',
          'His unwavering commitment to ethical business practices, fair compensation, and strict adherence to government guidelines has transformed the lives of thousands—from students to homemakers—enabling them to achieve financial independence while maintaining work-life balance. Under his visionary leadership, Global Book Publication has become a trusted name synonymous with integrity and excellence.',
        ],
        stats: [
          { value: '20+', label: 'YEARS EXPERIENCE' },
          { value: '50K+', label: 'LIVES IMPACTED' },
        ],
      },
      whyChoose: {
        title: 'Why Choose Global Book Publication?',
        subtitle:
          'We provide genuine work-from-home opportunities with transparent processes and guaranteed payments.',
        cards: [
          {
            title: '100% Guaranteed Payment',
            description:
              'Receive 50% advance salary within 10–15 minutes of registration. No waiting, no delays.',
            theme: 'green',
            icon: 'rupee',
          },
          {
            title: 'Govt. Approved Platform',
            description:
              'A verified and registered platform ensuring complete security and trust for all users.',
            theme: 'blue',
            icon: 'shield',
          },
          {
            title: 'Flexible Working Hours',
            description:
              'Work at your own pace with clear deadlines. Perfect for students and homemakers.',
            theme: 'pink',
            icon: 'clock',
          },
          {
            title: 'No Hidden Charges',
            description:
              'Transparent process with a one-time registration fee that is fully compensated by advance salary.',
            theme: 'yellow',
            icon: 'file',
          },
          {
            title: '24/7 Customer Support',
            description:
              'Dedicated support team available via WhatsApp (+91 8905234079) and Telegram to assist you at every step.',
            theme: 'orange',
            icon: 'headphones',
          },
        ],
      },
      certificationsSection: {
        orgTitle: 'GOVERNMENT OF INDIA',
        orgSubtitle: 'VERIFIED ORGANIZATION',
        motto: 'SATYAMEV JAYATE',
        badgeText: '100% VERIFIED & AUTHENTIC',
        title: 'Government Verified Certifications',
        subtitle:
          'Trusted by the Government of India. We operate with complete transparency and hold all necessary legal registrations to provide a secure work-from-home platform.',
      },
      projectsSection: {
        title: 'Handwriting & Book Typing Projects',
        subtitle:
          'Browse our work-from-home handwriting and book typing projects. Register karo aur 10–15 minutes mein',
        ctaText: 'Apply now',
      },
      reviewsSection: {
        title: 'Customers Review',
        subtitle:
          'See what our successful earners have to say about their experience with Global Book Publication.',
      },
      contactSection: {
        eyebrow: 'CUSTOMER SUPPORT',
        title: 'Contact & Support – Global Book Publication',
        subtitle:
          'Handwriting projects, registration, payment ya delivery se jude kisi bhi sawal ke liye support team se WhatsApp, Telegram, call ya email ke zariye sampark karein.',
        whatsappNumber: '+91 8905234079',
        telegramHandle: '@Anita_kumari_GBP',
        callNumber: '+91 8905234079',
        emailAddress: 'support@globalbookpublication.com',
        whatsappBtnText: 'WhatsApp par baat karein',
      },
      footer: {
        description:
          'Govt. of India verified platform empowering individuals to work from home through book typing projects. Earn while you learn with guaranteed payments.',
        govBadgeText: 'GOVT. APPROVED & VERIFIED',
        websiteUrl: 'https://globalbookpublication.com/',
        upiId: 'vishnusaini37535@okaxis',
        upiName: 'Vishnu Saini',
        upiQrUrl: '',
        address:
          'B-1/E-7, Mohan Co-operative Industrial Estate, Badarpur, New Delhi – 110044, India',
        telegramChannelBtnText: 'Join Official Telegram Channel',
        telegramChannelUrl: 'https://t.me/Anita_kumari_GBP',
        telegramSupportUrl: 'https://t.me/Anita_kumari_GBP',
        whatsappUrl: 'https://wa.me/918905234079',
        socialLinks: {
          facebook: '#',
          twitter: '#',
          instagram: '#',
          linkedin: '#',
        },
        floatingSendDetailsText: 'Send Details',
        floatingJoinChannelText: 'Join Channel',
      },
      faqs: [
        {
          question: 'How do I start a handwriting project from home?',
          answer:
            'Choose a project (50, 90, or 120 pages), click View Details & Register, and submit your details. Our support team will guide you through registration and parcel dispatch.',
        },
        {
          question: 'When will I receive the 50% advance salary?',
          answer:
            'Your 50% advance salary is transferred within 10–15 minutes of completing your registration via NEFT/IMPS/UPI.',
        },
        {
          question: 'Is the registration fee refundable?',
          answer:
            'Yes, it is a one-time 100% refundable fee that is merged and refunded with your advance salary.',
        },
      ],
    });
    console.log('Seeded SiteContent');
  }

  // 3. Seed Projects if empty
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany([
      {
        title: '50 Pages Handwriting Project',
        fee: 'Fee: Rs 550',
        description: 'Complete 50-page book project with 100 front/back pages',
        pages: 50,
        duration: '7 Days',
        totalSalary: 'Rs 25,000',
        advanceSalary: 'Rs 12,500',
        advanceNote: 'ADVANCE SALARY IN 10-15 MINUTES',
        order: 1,
        isActive: true,
      },
      {
        title: '90 Pages Handwriting Project',
        fee: 'Fee: Rs 750',
        description: 'Complete 90-page book project with 180 front/back pages',
        pages: 90,
        duration: '10 Days',
        totalSalary: 'Rs 30,000',
        advanceSalary: 'Rs 15,000',
        advanceNote: 'ADVANCE SALARY IN 10-15 MINUTES',
        order: 2,
        isActive: true,
      },
      {
        title: '120 Pages Handwriting Project',
        fee: 'Fee: Rs 850',
        description: 'Complete 120-page book project with 240 front/back pages',
        pages: 120,
        duration: '15 Days',
        totalSalary: 'Rs 35,000',
        advanceSalary: 'Rs 17,500',
        advanceNote: 'ADVANCE SALARY IN 10-15 MINUTES',
        order: 3,
        isActive: true,
      },
    ]);
    console.log('Seeded Projects');
  }

  // 4. Seed Certifications if empty
  const certCount = await Certification.countDocuments();
  if (certCount === 0) {
    await Certification.insertMany([
      {
        title: 'UDYAM Registration – Maharashtra',
        description: 'Official MSME registration certificate from the Government of India.',
        imageUrl: '',
        order: 1,
        isActive: true,
      },
      {
        title: 'Finance Awards 2022',
        description: 'Recognized for excellence in financial transparency and prompt payments.',
        imageUrl: '',
        order: 2,
        isActive: true,
      },
      {
        title: 'Certificate of Appointment',
        description: 'Official authorization and appointment certification.',
        imageUrl: '',
        order: 3,
        isActive: true,
      },
      {
        title: 'UDYAM Registration – West Bengal',
        description: 'Regional MSME registration certificate for West Bengal operations.',
        imageUrl: '',
        order: 4,
        isActive: true,
      },
      {
        title: 'International Book Publishing House',
        description: 'MSME verified publishing house certification.',
        imageUrl: '',
        order: 5,
        isActive: true,
      },
      {
        title: 'Travel Monograph Publication',
        description: 'Certified publication record under Global Books Publication.',
        imageUrl: '',
        order: 6,
        isActive: true,
      },
    ]);
    console.log('Seeded Certifications');
  }

  // 5. Seed Reviews if empty
  const reviewCount = await Review.countDocuments();
  if (reviewCount === 0) {
    await Review.insertMany([
      {
        reviewerName: 'Sunita Rani',
        caption: '50% Advance Payment Done – ₹12,270 via Paytm',
        imageUrl: '/images/reviews/review-4.jpg',
        rating: 5,
        order: 1,
        isActive: true,
      },
      {
        reviewerName: 'Simran Abdul',
        caption: '50% Advance Payment Done – ₹13,686 via Paytm',
        imageUrl: '/images/reviews/review-3.jpg',
        rating: 5,
        order: 2,
        isActive: true,
      },
      {
        reviewerName: 'Riya Banerjee',
        caption: 'Parcel Received – Everything is nice and accurate!',
        imageUrl: '/images/reviews/review-1.jpg',
        rating: 5,
        order: 3,
        isActive: true,
      },
      {
        reviewerName: 'Verified Worker',
        caption: 'Parcel mill gy ma’am – Thank you!',
        imageUrl: '/images/reviews/review-2.jpg',
        rating: 5,
        order: 4,
        isActive: true,
      },
      {
        reviewerName: 'Happy Customer',
        caption: 'Yes I received it and I love it. Quality is A1',
        imageUrl: '/images/reviews/review-5.jpg',
        rating: 5,
        order: 5,
        isActive: true,
      },
      {
        reviewerName: 'Verified Member',
        caption: 'Got my parcel – Today parcel received!',
        imageUrl: '/images/reviews/review-6.jpg',
        rating: 5,
        order: 6,
        isActive: true,
      },
      {
        reviewerName: 'Twinkle Client',
        caption: 'Received my parcel – Genuine company!',
        imageUrl: '/images/reviews/review-7.jpg',
        rating: 5,
        order: 7,
        isActive: true,
      },
    ]);
    console.log('Seeded Reviews');
  }
}

module.exports = seedDatabase;
