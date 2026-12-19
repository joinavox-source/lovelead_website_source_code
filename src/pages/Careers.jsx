import AnimateIn from '../components/AnimateIn';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';

const BENEFITS = [
  {
    title: 'Meaningful Work',
    desc: "Make a real, lasting impact on residents' lives every single day. Your care and compassion directly elevate the quality of life for seniors in our home.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    title: 'Supportive 1:3 Ratio',
    desc: 'Work in an intimate residential home with a favorable 1:3 staff-to-resident ratio, giving you the time and focus needed to deliver unhurried, person-centered care.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Training & Development',
    desc: 'Receive ongoing clinical guidance, paid orientation, and professional skill enhancement in medication administration, specialized dietary prep, and memory care.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20" />
        <path d="m17 5-5-3-5 3" />
        <path d="m17 19-5 3-5-3" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
  {
    title: 'Close-Knit Community',
    desc: 'Join a family-owned care environment in Cottage Grove where every team member is valued as an essential partner in our shared mission of dignified aging.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
];

const WORKPLACE_GALLERY = [
  {
    src: '/photos/lovelead_dining_area.jpeg',
    alt: 'Warm family-style dining area at LoveLead Assisted Living in Cottage Grove, MN',
    caption: 'Family-Style Dining Room',
  },
  {
    src: '/photos/lovelead_sofa_area.jpeg',
    alt: 'Inviting sofa lounge for resident fellowship and caregiver conversations at LoveLead',
    caption: 'Warm Resident Lounge',
  },
  {
    src: '/photos/lovelead_bedroom.jpeg',
    alt: 'Clean, sunlit private bedroom suite maintained by our care team at LoveLead Assisted Living',
    caption: 'Sunlit Private Suites',
  },
];

const APPLICATION_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdIpVZxslBzqTHRsxza4-ZaC-dnH8s7asKd5iH_IDuFtBayTg/viewform?usp=publish-editor';

const CAREERS_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.loveleadal.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Careers',
          item: 'https://www.loveleadal.com/careers',
        },
      ],
    },
    {
      '@type': 'JobPosting',
      title: 'Direct Support Professional (DSP)',
      description:
        'DSPs provide compassionate, person-centered care and assistance to residents in a safe, supportive, and respectful environment.',
      datePosted: '2026-10-01',
      employmentType: 'FULL_TIME',
      hiringOrganization: {
        '@type': 'Organization',
        '@id': 'https://www.loveleadal.com/#business',
        name: 'LoveLead Assisted Living',
        sameAs: [
          'https://www.loveleadal.com/',
          'https://www.facebook.com/profile.php?id=61595785694675',
          'https://www.instagram.com/loveleadal_official/',
        ],
      },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '7357 Jensen Ave S',
          addressLocality: 'Cottage Grove',
          addressRegion: 'MN',
          postalCode: '55016',
          addressCountry: 'US',
        },
      },
      totalJobOpenings: 2,
    },
  ],
};

export default function Careers() {
  return (
    <main id="main-content" className="careers-page">
      <SEO
        title="Careers & DSP Opportunities"
        description="Join the LoveLead AL LLC care team in Cottage Grove, MN. We are recruiting two (2) qualified Direct Support Professionals (DSPs) to provide compassionate, person-centered elder care."
        keywords="careers assisted living Cottage Grove, DSP jobs Minnesota, direct support professional hiring, caregiver jobs Twin Cities, LoveLead AL LLC careers"
        path="/careers"
        schema={CAREERS_SCHEMA}
      />

      {/* ===== FULL-WIDTH HERO SECTION ===== */}
      <section className="page-hero careers-hero">
        <img
          src="/photos/lovelead_frontyard.jpeg"
          alt="Exterior landscaped grounds and front entrance of LoveLead AL LLC residential home in Cottage Grove, MN"
          className="page-hero-bg-img"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <AnimateIn>
            <span className="page-hero-tag">Join Our Care Team</span>
            <h1 className="page-hero-title">Careers at LoveLead</h1>
            <p className="page-hero-desc">
              Make a meaningful difference every single day. Join our compassionate caregiving team dedicated to person-centered support in a warm, dignified residential setting.
            </p>
            <div className="careers-hero-stats">
              <div className="careers-hero-stat">
                <strong>2</strong>
                <span>Open DSP Roles</span>
              </div>
              <div className="careers-hero-stat">
                <strong>1:3</strong>
                <span>Staff-to-Resident Ratio</span>
              </div>
              <div className="careers-hero-stat">
                <strong>24/7</strong>
                <span>Supportive Care Team</span>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ===== FULL-WIDTH SPLIT JOB LISTING & WORKPLACE PHOTOS ===== */}
      <section className="section section-cream careers-open-roles-section">
        <div className="container">
          <div className="careers-split-layout">
            {/* Left Column: Featured DSP Job Listing */}
            <AnimateIn className="careers-split-main">
              <div className="card career-job-card">
                <div className="modal-accent-bar" style={{ height: '5px' }} />

                <div className="career-job-card-inner">
                  <div className="career-job-header">
                    <span className="career-category-tag">
                      LoveLead AL LLC &bull; Direct Support Professional (DSP) Application
                    </span>
                    <span className="career-hiring-badge">
                      <span className="career-pulse-dot" />
                      Now Actively Hiring
                    </span>
                  </div>

                  <h2 className="career-job-title">
                    WELCOME TO LOVELEAD AL LLC
                  </h2>

                  <p className="career-job-tagline">
                    Thank you for your interest in joining our team!
                  </p>

                  <p className="career-job-desc">
                    We are currently recruiting two (2) qualified Direct Support Professionals (DSPs) for our assisted living facility.
                  </p>

                  {/* Structured Position Meta Grid */}
                  <div className="career-meta-grid">
                    <div className="career-meta-tile">
                      <span className="career-meta-label">POSITION</span>
                      <strong className="career-meta-value-title">
                        Direct Support Professional (DSP)
                      </strong>
                    </div>

                    <div className="career-meta-tile">
                      <span className="career-meta-label">OPENINGS</span>
                      <span className="career-positions-pill">
                        2 Open Positions
                      </span>
                    </div>

                    <div className="career-meta-tile career-meta-tile--full">
                      <span className="career-meta-label">LOCATION</span>
                      <span className="career-meta-value">
                        7357 Jensen Ave S, Cottage Grove, MN 55016, United States
                      </span>
                    </div>
                  </div>

                  {/* Job Scope & Care Responsibilities */}
                  <div className="career-responsibilities-box">
                    <h3 className="career-responsibilities-title">
                      Role Summary &amp; Responsibilities
                    </h3>
                    <p className="career-responsibilities-summary">
                      DSPs provide compassionate, person-centered care and assistance to residents in a safe, supportive, and respectful environment.
                    </p>
                    <ul className="career-responsibilities-grid">
                      <li>Assisting residents with Activities of Daily Living (ADLs) such as dressing, bathing, and mobility</li>
                      <li>Medication reminders and administration support following approved care plans</li>
                      <li>Preparing nutritious, home-cooked meals following personalized dietary requirements</li>
                      <li>Engaging residents in meaningful recreational, cognitive, and social activities</li>
                      <li>Maintaining a clean, dignified, and comfortable residential home environment</li>
                      <li>Observing, documenting, and communicating health or behavioral changes to supervisory nurses</li>
                    </ul>
                  </div>

                  {/* Application Note */}
                  <div className="career-notice-banner">
                    <p>
                      <strong>Important:</strong> Please complete this application accurately. Our recruitment team will review your qualifications and contact suitable candidates for an initial interview.
                    </p>
                  </div>

                  {/* Prominent CTA Actions */}
                  <div className="career-actions-row">
                    <a
                      href={APPLICATION_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-lg"
                    >
                      <span>Apply Now via Official Form</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>

                    <a
                      href="tel:+16122603900"
                      className="btn btn-outline-dark btn-lg"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>Questions? (612) 260-3900</span>
                    </a>
                  </div>
                </div>
              </div>
            </AnimateIn>

            {/* Right Column: Visual Workplace Photo Collage */}
            <AnimateIn delay={0.1} className="careers-split-media">
              <div className="careers-photo-stack">
                <figure className="careers-photo-featured">
                  <img
                    src="/photos/lovelead_living_area.jpeg"
                    alt="Sunlit communal living room at LoveLead Assisted Living where caregivers and residents gather daily"
                    loading="lazy"
                  />
                  <figcaption>
                    Bright, welcoming living spaces designed for unhurried, personal care
                  </figcaption>
                </figure>

                <div className="careers-photo-pair">
                  <figure className="careers-photo-tile">
                    <img
                      src="/photos/lovelead_kitchen.jpeg"
                      alt="Clean modern kitchen at LoveLead Assisted Living where home-cooked resident meals are prepared"
                      loading="lazy"
                    />
                    <figcaption>Modern Home Kitchen</figcaption>
                  </figure>
                  <figure className="careers-photo-tile">
                    <img
                      src="/photos/lovelead_backyard.jpeg"
                      alt="Peaceful landscaped backyard at LoveLead Assisted Living in Cottage Grove, MN"
                      loading="lazy"
                    />
                    <figcaption>Peaceful Outdoor Grounds</figcaption>
                  </figure>
                </div>

                <div className="careers-environment-note card card--surface">
                  <h3>A Real Home, Not an Institution</h3>
                  <p>
                    At LoveLead, you care for residents in a peaceful Cottage Grove neighborhood home where you actually have the time to know every individual, build trust, and be supported by leadership.
                  </p>
                </div>

                <div className="careers-qualities-card card card--surface">
                  <h3>What We Look For in a DSP</h3>
                  <ul className="careers-qualities-list">
                    <li>Compassionate, patient, and respectful approach to senior care</li>
                    <li>Reliable attendance and strong teamwork in a 1:3 care setting</li>
                    <li>Commitment to resident dignity, safety, and daily comfort</li>
                    <li>Clear communication with supervisory nurses and families</li>
                  </ul>
                </div>

                <div className="careers-hiring-steps card card--surface">
                  <h3>Simple 3-Step Hiring Process</h3>
                  <div className="careers-steps-list">
                    <div className="careers-step-item">
                      <span className="careers-step-num">1</span>
                      <div>
                        <strong>Submit Application</strong>
                        <span>Complete our official online DSP form</span>
                      </div>
                    </div>
                    <div className="careers-step-item">
                      <span className="careers-step-num">2</span>
                      <div>
                        <strong>Team Interview</strong>
                        <span>Meet our care leadership in Cottage Grove</span>
                      </div>
                    </div>
                    <div className="careers-step-item">
                      <span className="careers-step-num">3</span>
                      <div>
                        <strong>Paid Orientation</strong>
                        <span>Hands-on training before your first shift</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ===== WHY WORK WITH US SECTION ===== */}
      <section className="section section-warm">
        <div className="container">
          <SectionHeader
            label="Why LoveLead"
            title="Why Work With Our Care Team"
            subtitle="We believe exceptional care starts with caregivers who feel valued, supported, and respected every day."
          />

          <div className="careers-benefits-grid">
            {BENEFITS.map((benefit, idx) => (
              <AnimateIn key={benefit.title} delay={idx * 0.08}>
                <div className="card career-benefit-card card-hover">
                  <div className="career-benefit-icon" aria-hidden="true">
                    {benefit.icon}
                  </div>
                  <h3 className="card-title">
                    {benefit.title}
                  </h3>
                  <p className="card-text">
                    {benefit.desc}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FULL-WIDTH WORKPLACE GALLERY ===== */}
      <section className="section section-cream careers-gallery-section">
        <div className="container">
          <SectionHeader
            label="Inside Our Home"
            title="Where You Will Work Every Day"
            subtitle="Explore the comfortable, sunlit residential setting our team cares for in Cottage Grove, Minnesota."
          />

          <div className="careers-gallery-grid">
            {WORKPLACE_GALLERY.map((photo, idx) => (
              <AnimateIn key={photo.src} delay={idx * 0.08}>
                <figure className="careers-gallery-card">
                  <div className="careers-gallery-img-wrap">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                    />
                  </div>
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FULL-WIDTH SPLIT BOTTOM CTA ===== */}
      <section className="section section-warm careers-bottom-cta-section">
        <div className="container">
          <AnimateIn>
            <div className="careers-bottom-cta-card card card--surface">
              <div className="careers-bottom-cta-media">
                <img
                  src="/photos/lovelead_frontyard2.jpeg"
                  alt="Front entrance of LoveLead Assisted Living residential home in Cottage Grove, Minnesota"
                  loading="lazy"
                />
              </div>
              <div className="careers-bottom-cta-content">
                <span className="section-tag">Take the Next Step</span>
                <h2 className="section-title">
                  Ready to Make a Meaningful Difference?
                </h2>
                <p className="section-subtitle">
                  Join our supportive Cottage Grove assisted living community. Apply online through our official Google Form or contact our recruitment team directly.
                </p>
                <div className="btn-group careers-bottom-cta-actions">
                  <a
                    href={APPLICATION_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg"
                  >
                    <span>Apply Now</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                  <a
                    href="tel:+16122603900"
                    className="btn btn-outline-dark btn-lg"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>Call (612) 260-3900</span>
                  </a>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>
    </main>
  );
}
