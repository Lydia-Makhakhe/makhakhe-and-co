
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

import './FeaturedWork.css';

const featuredProjects = [
  {
    number: '01',
    category: 'DIGITAL IDENTITY & BRANDING',
    title: 'Digital Business Card',
    client: 'Hair Happens / Kate Collections',
    description:
      'A bespoke digital identity bringing together personal branding, two entrepreneurial ventures and contact details in one elegant experience.',
    image: '/images/projects/digital-card-preview.jpeg',
    imageAlt: 'Digital business card designed for Hair Happens and Kate Collections',
    visualClass: 'digital-card',
    status: 'LIVE PROJECT',
    url: 'https://rct-digital-card.vercel.app/',
    action: 'View live project',
  },
  {
    number: '02',
    category: 'CORPORATE WEB DEVELOPMENT',
    title: 'MGP Investments',
    client: 'Website reimagining',
    description:
      'A refined corporate experience for a property development and investment business, bringing its services, projects and identity together.',
    image: '/images/projects/mgp-investments-preview.jpeg',
    imageAlt: 'MGP Investments website preview',
    visualClass: 'mgp-investments',
    status: 'FEATURED PROJECT',
    url: 'https://mgp-investments.netlify.app/',
    action: '',
  },
  {
    number: '03',
    category: 'BUSINESS WEB DEVELOPMENT',
    title: 'Makhakhe Electrics',
    client: 'Business website',
    description:
      'A digital presence for an electrical services business, making its offering clearer and helping customers connect with the business.',
    image: '/images/projects/makhakhe-electrics-preview.png',
    imageAlt: 'Makhakhe Electrics website preview',
    visualClass: 'makhakhe-electrics',
    status: 'FEATURED PROJECT',
    url: 'https://makhakhe-electrics.netlify.app/',
    action: '',
  },
];

function ProjectCard({ project, duplicate = false }) {
  return (
    <article
      className="featured-project-card"
      aria-label={
        duplicate
          ? undefined
          : `${project.title}, ${project.client}`
      }
    >
      {/* Project label */}
      <div className="featured-project-top">
        <span className="featured-project-number">
          PROJECT / {project.number}
        </span>

        <span className="featured-project-category">
          {project.category}
        </span>
      </div>

      {/* Project image */}
      <div
        className={`featured-project-art featured-project-art--${project.visualClass}`}
      >
        <div className="featured-project-art-grid" />

        <img
          src={project.image}
          alt={duplicate ? '' : project.imageAlt}
          className="featured-project-image"
          loading="lazy"
          draggable="false"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />

        <div className="featured-project-art-overlay" />

        <span className="featured-project-art-index">
          {project.number}
        </span>

        <span className="featured-project-art-brand">
          MAKHAKHE & CO.
        </span>
      </div>

      {/* Project details */}
      <div className="featured-project-information">
        <div className="featured-project-client">
          {project.client}
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>
      </div>

      {/* Project status and action */}
      <div className="featured-project-bottom">
        <span className="featured-project-status">
          <span className="featured-project-status-dot" />
          {project.status}
        </span>

        {project.url ? (
          <a
            href={project.url}
            className="featured-project-link"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : undefined}
            aria-label={`View ${project.title} live project`}
          >
            {project.action}
            <ArrowUpRight size={15} />
          </a>
        ) : (
          <span className="featured-project-upcoming">
            Case study coming soon
          </span>
        )}
      </div>
    </article>
  );
}

function FeaturedWork() {
  const location = useLocation();

  // Scroll to the section when navigating to /#work.
  useEffect(() => {
    if (location.pathname !== '/' || location.hash !== '#work') {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById('work')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <section className="featured-work-section" id="work">
      <div className="featured-work-container">

        {/* SECTION INTRODUCTION */}
        <div className="featured-work-heading">
          <div className="featured-work-eyebrow">
            <span className="featured-work-eyebrow-line" />
            <span>SELECTED WORK</span>
          </div>

          <div className="featured-work-heading-content">
            <div>
              <h2>
                Ideas made
                <span> tangible.</span>
              </h2>

              <p>
                A look at some of the digital experiences, platforms
                and solutions we've been bringing to life.
              </p>
            </div>

            <div className="featured-work-heading-mark">
              <Sparkles size={18} strokeWidth={1.4} />
              <span>MADE WITH PURPOSE</span>
            </div>
          </div>
        </div>

        {/* FEATURED PROJECTS */}
        <div className="featured-work-directory">

          <div className="featured-work-directory-heading">
            <span>FEATURED PROJECTS</span>

            <span>
              {String(featuredProjects.length).padStart(2, '0')} SELECTED
            </span>
          </div>

          <div
            className="featured-work-marquee"
            role="region"
            aria-label="Featured projects"
          >
            <div className="featured-work-track">

              {/* ORIGINAL PROJECT SET */}
              <div className="featured-work-group">
                {featuredProjects.map((project) => (
                  <ProjectCard
                    key={project.number}
                    project={project}
                  />
                ))}
              </div>

              {/* DUPLICATE SET FOR CONTINUOUS MOVEMENT */}
              <div
                className="featured-work-group"
                aria-hidden="true"
              >
                {featuredProjects.map((project) => (
                  <ProjectCard
                    key={`duplicate-${project.number}`}
                    project={project}
                    duplicate
                  />
                ))}
              </div>

            </div>
          </div>

          {/* MARQUEE FOOTER */}
          <div className="featured-work-marquee-footer">
            <div className="featured-work-motion-hint">
              <span className="featured-work-motion-dot" />
              <span>EXPLORE SELECTED WORK</span>
            </div>

            <span className="featured-work-direction">
              RIGHT <ArrowUpRight size={12} /> LEFT
            </span>
          </div>

        </div>

        {/* SECTION CLOSING */}
        <div className="featured-work-closing">
          <div className="featured-work-closing-copy">
            <span className="featured-work-closing-label">
              A GROWING BODY OF WORK
            </span>

            <p>
              A selection of projects we've had the opportunity to shape.
              More ideas, collaborations and digital experiences are in
              progress.
            </p>
          </div>

          <Link
            to="/contact"
            className="featured-work-contact-link"
          >
            <span>Have a project in mind?</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default FeaturedWork;
