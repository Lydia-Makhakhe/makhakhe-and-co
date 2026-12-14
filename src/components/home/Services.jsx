
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import {
  ArrowUpRight,
  Building2,
  Check,
  Code2,
  Compass,
  Heart,
  Monitor,
  PartyPopper,
  Sparkles,
  Store,
} from 'lucide-react';

import './Services.css';

const scrollToTop = () => {
  requestAnimationFrame(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  });
};

const audiences = [
  {
    number: '01',
    title: 'Hospitality & Events',
    description:
      'Digital experiences that help hospitality and event businesses present their offerings and connect with their audiences.',
    examples: 'Hotels, venues, restaurants and event organisers',
    icon: PartyPopper,
    accent: 'hospitality',
  },
  {
    number: '02',
    title: 'Individuals & Hosts',
    description:
      'Thoughtful digital solutions for personal projects, independent professionals and people bringing new ideas to life.',
    examples: 'Personal brands, portfolios and independent projects',
    icon: Heart,
    accent: 'individuals',
  },
  {
    number: '03',
    title: 'Business Owners & Entrepreneurs',
    description:
      'Practical technology that helps businesses establish their digital presence, improve processes and grow with confidence.',
    examples: 'Startups, small businesses and growing ventures',
    icon: Store,
    accent: 'business',
  },
  {
    number: '04',
    title: 'Companies & Organisations',
    description:
      'Purposeful software, systems and digital strategy for organisations with more complex operational needs.',
    examples: 'Established companies, institutions and teams',
    icon: Building2,
    accent: 'organisations',
  },
];

const services = [
  {
    number: '01',
    category: 'DESIGN & EXPERIENCE',
    title: 'Human-Centred Digital Design',
    shortTitle: 'Digital Design',
    description:
      'We design digital experiences around real people. From the first impression to the smallest interaction, every detail has a purpose.',
    outcome:
      'Clear, intuitive digital experiences that are easy to understand and enjoyable to use.',
    capabilities: [
      'User interface (UI) design',
      'User experience (UX) design',
      'Responsive web design',
      'Digital identity and visual direction',
    ],
    icon: Monitor,
    keywords: ['Intuitive', 'Accessible', 'Purposeful'],
  },
  {
    number: '02',
    category: 'INTERACTIVE SOLUTIONS',
    title: 'Interactive Digital Experiences',
    shortTitle: 'Digital Experiences',
    description:
      'We bring ideas to life through engaging websites, applications and interactive platforms that help people connect, explore and get things done.',
    outcome:
      'Engaging digital platforms that make interactions simpler and more meaningful.',
    capabilities: [
      'Website design and development',
      'Interactive web applications',
      'E-commerce experiences',
      'Digital platform development',
    ],
    icon: Sparkles,
    keywords: ['Engaging', 'Responsive', 'Connected'],
  },
  {
    number: '03',
    category: 'ENGINEERING & DEVELOPMENT',
    title: 'Software & Systems Engineering',
    shortTitle: 'Software Engineering',
    description:
      'We engineer reliable software and connected systems that solve practical problems. Our approach brings together thoughtful architecture, dependable development and continuous improvement.',
    outcome:
      'Scalable, maintainable software built to support real operational needs.',
    capabilities: [
      'Custom software development',
      'Backend and API development',
      'Systems integration',
      'Testing, optimisation and maintenance',
    ],
    icon: Code2,
    keywords: ['Reliable', 'Scalable', 'Built to last'],
  },
  {
    number: '04',
    category: 'STRATEGY & ADVISORY',
    title: 'Digital Strategy & Technology Advisory',
    shortTitle: 'Technology Advisory',
    description:
      'We help individuals and organisations make informed technology decisions, identify opportunities and turn digital ambitions into practical plans.',
    outcome:
      'A clearer technology direction, with practical steps to move forward.',
    capabilities: [
      'Digital transformation guidance',
      'Technology assessment',
      'Solution planning and roadmapping',
      'Technical consultation',
    ],
    icon: Compass,
    keywords: ['Strategic', 'Practical', 'Forward-thinking'],
  },
];

function Services() {
  const [activeService, setActiveService] = useState(0);

  const selectedService = services[activeService];
  const SelectedIcon = selectedService.icon;

  return (
    <section className="services-section" id="services">
      <div className="services-transition" aria-hidden="true">
        <span className="services-transition-line" />
        <span className="services-transition-light" />
      </div>

      <div className="services-container">

        {/* SECTION INTRODUCTION */}

        <motion.header
          className="services-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="services-eyebrow">
            <span className="services-eyebrow-line" />
            <span>WHAT WE DO</span>
            <span className="services-eyebrow-divider">/</span>
            <span>OUR EXPERTISE</span>
          </div>

          <div className="services-heading-content">
            <h2>
              Technology with
              <br />
              <span>purpose.</span> Built for people.
            </h2>

            <p>
              We combine design, engineering and strategic thinking to
              create digital experiences and systems that serve real needs.
            </p>
          </div>

          <div className="services-heading-footer">
            <span>OUR APPROACH</span>

            <div className="services-philosophy">
              <span>DESIGN-LED</span>
              <i>+</i>
              <span>HUMAN-CENTRED</span>
              <i>+</i>
              <span>DIGITALLY ENGINEERED</span>
            </div>
          </div>
        </motion.header>

        {/* SERVICE EXPLORER */}

        <motion.div
          className="service-explorer"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: 0.7,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="service-selector">
            <div className="service-selector-heading">
              <span className="service-selector-label">
                EXPLORE OUR SERVICES
              </span>

              <span className="service-selector-count">
                04 / SERVICES
              </span>
            </div>

            <div
              className="service-options"
              role="tablist"
              aria-label="Our services"
            >
              {services.map((service, index) => {
                const ServiceIcon = service.icon;
                const isActive = activeService === index;

                return (
                  <button
                    key={service.number}
                    type="button"
                    role="tab"
                    id={`service-tab-${index}`}
                    aria-selected={isActive}
                    aria-controls="service-display"
                    className={`service-option ${
                      isActive ? 'active' : ''
                    }`}
                    onClick={() => setActiveService(index)}
                  >
                    <span className="service-option-number">
                      {service.number}
                    </span>

                    <span className="service-option-main">
                      <ServiceIcon
                        className="service-option-icon"
                        size={18}
                        strokeWidth={1.6}
                      />

                      <span className="service-option-title">
                        {service.shortTitle}
                      </span>
                    </span>

                    <ArrowUpRight
                      className="service-option-arrow"
                      size={15}
                    />

                    <span className="service-option-indicator" />
                  </button>
                );
              })}
            </div>

            <div className="service-selector-footer">
              <span className="service-selector-dot" />
              <span>SELECT TO EXPLORE</span>
            </div>
          </div>

          <div
            className="service-display"
            id="service-display"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeService}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedService.number}
                className="service-display-content"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  duration: 0.28,
                  ease: 'easeOut',
                }}
              >
                <div className="service-display-top">
                  <span className="service-display-category">
                    {selectedService.category}
                  </span>

                  <span className="service-display-number">
                    {selectedService.number} <i>/</i> 04
                  </span>
                </div>

                <div className="service-display-title-row">
                  <div className="service-display-icon">
                    <SelectedIcon
                      size={25}
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3>{selectedService.title}</h3>
                </div>

                <p className="service-display-description">
                  {selectedService.description}
                </p>

                <div className="service-display-divider" />

                <div className="service-display-details">
                  <div className="service-capabilities">
                    <span className="service-detail-label">
                      WHAT WE OFFER
                    </span>

                    <ul>
                      {selectedService.capabilities.map((capability) => (
                        <li key={capability}>
                          <Check size={14} strokeWidth={2} />
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-outcome">
                    <span className="service-detail-label">
                      THE OUTCOME
                    </span>

                    <p>{selectedService.outcome}</p>
                  </div>
                </div>

                <div className="service-display-footer">
                  <div className="service-keywords">
                    {selectedService.keywords.map((keyword) => (
                      <span key={keyword}>{keyword}</span>
                    ))}
                  </div>

                  <Link
                    className="service-display-cta"
                    to="/contact"
                    onClick={scrollToTop}
                  >
                    <span>Discuss a project</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            <span
              className="service-display-watermark"
              aria-hidden="true"
            >
              {selectedService.number}
            </span>

            <div
              className="service-display-decoration"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>
          </div>
        </motion.div>

        {/* WHO WE WORK WITH */}

        <motion.section
          className="services-audience"
          id="who-we-serve"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="audience-heading">
            <div className="audience-heading-main">
              <div className="services-eyebrow">
                <span className="services-eyebrow-line" />
                <span>WHO WE WORK WITH</span>
              </div>

              <h3>
                Different people.
                <br />
                <span>One shared ambition.</span>
              </h3>
            </div>

            <div className="audience-heading-aside">
              <p>
                Good ideas come from everywhere. We work with people at
                different stages, helping turn their needs and ambitions
                into meaningful digital work.
              </p>
            </div>
          </div>

          <div className="audience-grid">
            {audiences.map((audience, index) => {
              const AudienceIcon = audience.icon;

              return (
                <motion.article
                  className={`audience-item audience-item-${audience.accent}`}
                  key={audience.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="audience-item-top">
                    <span className="audience-item-number">
                      {audience.number}
                    </span>

                    <AudienceIcon
                      className="audience-item-icon"
                      size={21}
                      strokeWidth={1.5}
                    />

                    <span className="audience-item-line" />
                  </div>

                  <div className="audience-item-content">
                    <h4>{audience.title}</h4>
                    <p>{audience.description}</p>
                  </div>

                  <div className="audience-item-bottom">
                    <span className="audience-item-label">
                      A FEW EXAMPLES
                    </span>

                    <span className="audience-item-examples">
                      {audience.examples}
                    </span>

                    <span className="audience-item-index">
                      0{index + 1}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* BOTTOM CTA */}

          <div className="services-bottom-cta">
            <div className="services-bottom-cta-copy">
              <span className="services-bottom-cta-label">
                HAVE SOMETHING IN MIND?
              </span>

              <p>
                Let's turn a good idea into something real.
              </p>
            </div>

            <Link
              to="/contact"
              onClick={scrollToTop}
            >
              <span>Start a conversation</span>
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.section>
      </div>
    </section>
  );
}

export default Services;
