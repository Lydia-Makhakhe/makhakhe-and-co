
import {
  ArrowUpRight,
  Network,
  Code2,
  Lightbulb,
  HeartHandshake,
  Palette,
  Target,
  BriefcaseBusiness,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import './About.css';

const profile = {
  name: 'Tleleng Makhakhe',
  role: 'Software Engineer',
  portrait: '/images/profile/my portrait.jpeg',
  linkedin: 'https://www.linkedin.com/in/tleleng-makhakhe/',
  github: 'https://github.com/Lydia-Makhakhe',
  projects: '/#work',
};

const qualities = [
  {
    title: 'Creative thinking',
    description: 'Exploring fresh perspectives and possibilities.',
    icon: Palette,
  },
  {
    title: 'Technical craft',
    description: 'Building thoughtful, reliable digital experiences.',
    icon: Lightbulb,
  },
  {
    title: 'Human-centred',
    description: 'Keeping people and their needs in focus.',
    icon: HeartHandshake,
  },
  {
    title: 'Purpose-driven',
    description: 'Turning ideas into practical outcomes.',
    icon: Target,
  },
];

const profileLinks = [
  {
    label: 'LinkedIn',
    description: 'Professional network and experience',
    href: profile.linkedin,
    icon: Network,
    external: true,
  },
  {
    label: 'GitHub',
    description: 'Code, repositories and experiments',
    href: profile.github,
    icon: Code2,
    external: true,
  },
  {
    label: 'Featured Projects',
    description: 'Selected work and collaborations',
    href: profile.projects,
    icon: BriefcaseBusiness,
    internal: true,
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-background-grid" aria-hidden="true" />
      <div className="about-background-glow" aria-hidden="true" />

      <div className="about-container">

        {/* PAGE INTRODUCTION */}
        <header className="about-heading">
          <div className="about-eyebrow">
            <span className="about-eyebrow-line" />
            <span>PERSONAL DIGITAL PROFILE</span>
            <span className="about-eyebrow-index">001 / ABOUT</span>
          </div>

          <div className="about-heading-content">
            <h2>
              Beyond the <span>interface.</span>
            </h2>

            <p>
              A little about the person behind the work, the thinking
              and the ideas.
            </p>
          </div>
        </header>

        {/* IDENTITY AND INTRODUCTION */}
        <div className="identity-layout">

          <div className="identity-profile">
            <div className="identity-portrait-frame">
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                className="identity-portrait"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
            </div>

            <div className="identity-profile-details">
              <div>
                <h3>{profile.name}</h3>
                <p>{profile.role}</p>
              </div>

              <span className="identity-profile-mark">M&amp;CO.</span>
            </div>
          </div>

          <div className="identity-introduction">
            <span className="about-small-label">A LITTLE ABOUT ME</span>

            <h3>
              Engineering with purpose.
              <span> Creating with perspective.</span>
            </h3>

            <p>
              I'm a Software Engineer interested in the space where
              technology, creativity and human experience meet. I enjoy
              turning ideas and complex problems into digital experiences
              that are useful, intuitive and thoughtfully built.
            </p>

            <p>
              My approach combines curiosity, considered design and
              practical engineering. I care about how things work, how
              people experience them and the value they create.
            </p>

            <div className="identity-qualities">
              {qualities.map((quality) => {
                const Icon = quality.icon;

                return (
                  <div className="identity-quality" key={quality.title}>
                    <div className="quality-icon">
                      <Icon size={16} strokeWidth={1.7} />
                    </div>

                    <div className="quality-copy">
                      <h4>{quality.title}</h4>
                      <p>{quality.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* DIGITAL CONNECTIONS */}
        <section className="profile-links-section">
          <div className="about-subheading">
            <div>
              <span className="about-small-label">DIGITAL CONNECTIONS</span>
              <h3>Find me elsewhere.</h3>
              <p>
                A few places to explore what I do and what I create.
              </p>
            </div>

            <span className="about-section-index">002 / CONNECT</span>
          </div>

          <div className="profile-links-grid">
            {profileLinks.map((link, index) => {
              const Icon = link.icon;

              const content = (
                <>
                  <span className="profile-link-number">
                    0{index + 1}
                  </span>

                  <div className="profile-link-icon">
                    <Icon size={18} strokeWidth={1.7} />
                  </div>

                  <div className="profile-link-information">
                    <h4>{link.label}</h4>
                    <p>{link.description}</p>
                  </div>

                  <ArrowUpRight
                    className="profile-link-arrow"
                    size={17}
                    strokeWidth={1.7}
                  />
                </>
              );

              if (link.internal) {
                return (
                  <Link
                    to={link.href}
                    key={link.label}
                    className="profile-link-card"
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <a
                  href={link.href}
                  key={link.label}
                  className="profile-link-card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              );
            })}
          </div>
        </section>

        {/* NEXT CONNECTION */}
        <section className="about-contact" id="next-connection">
          <div className="about-contact-copy">
            <span className="about-small-label">
              THE NEXT CONNECTION
            </span>

            <h3>
              Have something in mind?
              <span> Let's talk.</span>
            </h3>

            <p>
              A project, an opportunity or simply an idea worth exploring.
              I'd love to hear about it.
            </p>
          </div>

          <Link to="/contact" className="about-contact-link">
            <span>Get in touch</span>
            <ArrowUpRight size={18} strokeWidth={1.8} />
          </Link>
        </section>

        {/* PAGE FOOTER */}
        <footer className="about-page-footer">
          <span>MAKHAKHE &amp; CO.</span>
          <span>LESOTHO · SOUTHERN AFRICA</span>
        </footer>
      </div>
    </section>
  );
}

export default About;
