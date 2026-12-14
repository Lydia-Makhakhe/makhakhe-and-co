
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

import './FeaturedWork.css';

/* =========================================
   FEATURED PROJECTS
========================================= */

const featuredProjects = [
  {
    number: '01',
    category: 'DIGITAL IDENTITY & BRANDING',
    title: 'Digital Business Card',
    client: 'Hair Happens / Kate Collections',
    description:
      'A bespoke digital identity bringing together personal branding, two entrepreneurial ventures and contact details in one elegant experience.',
    image: '/images/projects/db-card.jpg',
    imageAlt:
      'Digital business card designed for Hair Happens and Kate Collections',
    visualClass: 'digital-card',
    status: 'LIVE PROJECT',
    url: 'https://rct-digital-card.vercel.app/',
    action: 'Explore project',
  },
  {
    number: '02',
    category: 'CORPORATE WEB DEVELOPMENT',
    title: 'MGP Investments',
    client: 'Website reimagining',
    description:
      'A refined corporate experience for a property development and investment business, bringing its services, projects and identity together.',
    image: '/images/projects/mgp-logo.jpg',
    imageAlt: 'MGP Investments website preview',
    visualClass: 'mgp-investments',
    status: 'LIVE PROJECT',
    url: 'https://mgp-investments.netlify.app/',
    action: 'Explore project',
  },
  {
    number: '03',
    category: 'BUSINESS WEB DEVELOPMENT',
    title: 'Makhakhe Electrics',
    client: 'Business website',
    description:
      'A digital presence for an electrical services business, making its offering clearer and helping customers connect with the business.',
    image: '/images/projects/makhakhe-electrics-logo.png',
    imageAlt: 'Makhakhe Electrics website preview',
    visualClass: 'makhakhe-electrics',
    status: 'LIVE PROJECT',
    url: 'https://makhakhe-electrics.netlify.app/',
    action: 'Explore project',
  },
  {
    number: '04',
    category: 'MARKETPLACE WEB DEVELOPMENT',
    title: 'Mmaraka.LS',
    client: 'Basotho digital marketplace',
    description:
      'A modern digital marketplace connecting Basotho buyers and sellers, creating a central space to discover products, explore local businesses and support commerce in Lesotho.',
    image: '/images/projects/mmaraka-ls.jpg',
    imageAlt: 'Mmaraka.LS digital marketplace website preview',
    visualClass: 'mmaraka-ls',
    status: 'LIVE PROJECT',
    url: 'https://mmaraka-ls.netlify.app/',
    action: 'Explore project',
  },
];

/* =========================================
   PROJECT CARD
========================================= */

function ProjectCard({ project }) {
  return (
    <article
      className={`featured-project-card featured-project-card--${project.visualClass}`}
      data-reveal
    >
      <a
        href={project.url}
        className="featured-project-visual-link"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Explore ${project.title} live project`}
      >
        <div className="featured-project-visual">
          <div className="featured-project-visual-background" />

          <div className="featured-project-visual-grid" />

          <img
            src={project.image}
            alt={project.imageAlt}
            className="featured-project-image"
            loading="lazy"
            draggable="false"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />

          <div className="featured-project-image-overlay" />

          <div className="featured-project-visual-top">
            <span className="featured-project-index">
              {project.number}
            </span>

            <span className="featured-project-live">
              <span />
              {project.status}
            </span>
          </div>

          <span className="featured-project-visual-action">
            <ArrowUpRight
              size={19}
              strokeWidth={1.6}
            />
          </span>

          <span className="featured-project-visual-caption">
            VIEW PROJECT
          </span>
        </div>
      </a>

      <div className="featured-project-information">
        <div className="featured-project-meta">
          <span className="featured-project-category">
            {project.category}
          </span>

          <span className="featured-project-client">
            {project.client}
          </span>
        </div>

        <div className="featured-project-title-row">
          <h3>{project.title}</h3>

          <a
            href={project.url}
            className="featured-project-text-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Explore ${project.title}`}
          >
            <span>{project.action}</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <p>{project.description}</p>

        <div className="featured-project-bottom-line">
          <span>PROJECT / {project.number}</span>

          <span className="featured-project-bottom-indicator">
            <span />
            AVAILABLE TO EXPLORE
          </span>
        </div>
      </div>
    </article>
  );
}

/* =========================================
   FEATURED WORK SECTION
========================================= */

function FeaturedWork() {
  const location = useLocation();

  /* =========================================
     SECTION HASH NAVIGATION
  ========================================= */

  useEffect(() => {
    if (
      location.pathname !== '/' ||
      location.hash !== '#work'
    ) {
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

  /* =========================================
     SCROLL REVEAL ANIMATION
  ========================================= */

  useEffect(() => {
    const section = document.getElementById('work');

    if (!section) return;

    const revealElements = section.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => {
        element.classList.add('is-visible');
      });

      return;
    }

    section.classList.add('motion-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -45px 0px',
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      section.classList.remove('motion-ready');
    };
  }, []);

  /* =========================================
     RENDER
  ========================================= */

  return (
    <section
      className="featured-work-section"
      id="work"
    >
      <div className="featured-work-transition">
        <span />
      </div>

      <div className="featured-work-container">

        {/* SECTION INTRODUCTION */}

        <div
          className="featured-work-heading"
          data-reveal
        >
          <div className="featured-work-eyebrow">
            <span className="featured-work-eyebrow-line" />
            <span>SELECTED WORK</span>
          </div>

          <div className="featured-work-heading-content">
            <div className="featured-work-heading-copy">
              <h2>
                Ideas made
                <span> tangible.</span>
              </h2>

              <p>
                Every project starts with an idea. Here's a look
                at some of the digital experiences, platforms
                and solutions we've brought to life.
              </p>
            </div>

            <div className="featured-work-heading-mark">
              <Sparkles size={17} strokeWidth={1.4} />

              <span>
                DESIGNED WITH INTENTION. BUILT WITH PURPOSE.
              </span>
            </div>
          </div>
        </div>

        {/* PROJECT COLLECTION */}

        <div
          className="featured-work-directory"
          data-reveal
        >
          <div className="featured-work-directory-heading">
            <span>THE PROJECT COLLECTION</span>
          </div>

          <div className="featured-work-grid">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.number}
                project={project}
              />
            ))}
          </div>
        </div>

        {/* CONNECTED CALL TO ACTION */}

        <div
          className="featured-work-cta"
          data-reveal
        >
          <div className="featured-work-cta-content">
            <span className="featured-work-cta-label">
              WHAT'S NEXT?
            </span>

            <h3>
              Have an idea?
              <span> Let's bring it to life.</span>
            </h3>

            <p>
              Whether you're starting with a clear vision or
              just exploring possibilities, let's build something
              meaningful together.
            </p>
          </div>

          <Link
            to="/contact"
            className="featured-work-contact-link"
            onClick={() => {
              window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'instant',
              });
            }}
          >
            <span>Start a project</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default FeaturedWork;
