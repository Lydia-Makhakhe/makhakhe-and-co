import {
  ArrowUpRight,
  Network,
  Code2,
  Mail,
  Camera,
  Globe,
  FileText,
  MessageCircle,
  Copy,
  Lightbulb,
  HeartHandshake,
  Palette,
  Target,
  BriefcaseBusiness,
} from 'lucide-react';

import { Link, useNavigate } from 'react-router-dom';

import './About.css';

const profile = {
  name: 'Tleleng Makhakhe',
  role: 'Software Engineer',
  location: 'Lesotho',
  portrait: '/images/profile/my portrait.jpeg',
  email: '',
  linkedin: '',
  github: '',
  cv: '/documents/Tleleng-Makhakhe-CV.pdf',
  website: '',
  instagram: '',
  whatsapp: '',
  projects: '/#work',
};

const profileLinks = [
  {
    label: 'LinkedIn',
    description: 'Professional network',
    href: profile.linkedin,
    icon: Network,
  },
  {
    label: 'GitHub',
    description: 'Code and repositories',
    href: profile.github,
    icon: Code2,
  },
  {
    label: 'Curriculum Vitae',
    description: 'Experience and qualifications',
    href: profile.cv,
    icon: FileText,
  },
  {
    label: 'Email',
    description: 'Get in touch directly',
    href: profile.email ? `mailto:${profile.email}` : '',
    icon: Mail,
  },
  {
    label: 'Featured Projects',
    description: 'Explore selected work',
    href: profile.projects,
    icon: BriefcaseBusiness,
  },
  {
    label: 'Personal Website',
    description: 'My digital space',
    href: profile.website,
    icon: Globe,
  },
  {
    label: 'Instagram',
    description: 'Creative side and interests',
    href: profile.instagram,
    icon: Camera,
  },
  {
    label: 'WhatsApp',
    description: 'Start a conversation',
    href: profile.whatsapp
      ? `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`
      : '',
    icon: MessageCircle,
  },
];

const qualities = [
  {
    title: 'Creative thinking',
    description: 'Fresh perspectives and imaginative problem-solving.',
    icon: Palette,
  },
  {
    title: 'Technical craft',
    description: 'Building thoughtful, reliable digital experiences.',
    icon: Lightbulb,
  },
  {
    title: 'Human-centred',
    description: 'Keeping people and their needs at the centre.',
    icon: HeartHandshake,
  },
  {
    title: 'Purpose-driven',
    description: 'Turning ideas into practical outcomes.',
    icon: Target,
  },
];

function About() {
  const navigate = useNavigate();

  const availableLinks = profileLinks.filter((link) => link.href);

  // Ensure the Contact page opens at the very top.
  const handleContactNavigation = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });

    navigate('/contact');

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  };

  const copyEmail = async () => {
    if (!profile.email) return;

    try {
      await navigator.clipboard.writeText(profile.email);
      alert('Email address copied.');
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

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
          </div>

          <div className="about-heading-content">
            <h2>
              Beyond the <span>interface.</span>
            </h2>

            <p>
              A little about the person behind the work.
            </p>
          </div>
        </header>

        {/* IDENTITY */}
        <div className="identity-layout">
          <article className="identity-card">
            <div className="identity-card-glare" aria-hidden="true" />

            <div className="identity-card-top">
              <div className="identity-brand">
                <span className="identity-brand-dot" />
                MAKHAKHE & CO.
              </div>

              <span className="identity-card-mark">
                DIGITAL ENGINEERING
              </span>
            </div>

            <div className="identity-visual">
              <div className="identity-visual-grid" />
              <div className="identity-visual-glow" />

              <div className="identity-orbit identity-orbit-one" />
              <div className="identity-orbit identity-orbit-two" />
              <div className="identity-orbit identity-orbit-three" />

              <div className="identity-orbit-point" />

              <div className="identity-crosshair identity-crosshair-one" />
              <div className="identity-crosshair identity-crosshair-two" />

              <div className="identity-monogram">TM</div>

              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                className="identity-portrait"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />

              <div className="identity-portrait-shine" />
              <div className="identity-scan-line" />
            </div>

            <div className="identity-details">
              <div className="identity-name-block">
                <span className="identity-label">HELLO, I'M</span>
                <h3>{profile.name}</h3>
              </div>

              <div className="identity-meta">
                <div>
                  <span className="identity-label">PROFESSION</span>
                  <p>{profile.role}</p>
                </div>

                <div>
                  <span className="identity-label">BASED IN</span>
                  <p className="identity-location">
                    <span
                      className="lesotho-flag"
                      role="img"
                      aria-label="Lesotho flag"
                    >
                      🇱🇸
                    </span>
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="identity-card-bottom">
              <span>TECHNOLOGY · CREATIVITY · PURPOSE</span>
              <span className="identity-card-symbol">M&CO.</span>
            </div>
          </article>

          {/* INTRODUCTION */}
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
                      <Icon size={17} strokeWidth={1.7} />
                    </div>

                    <div className="quality-copy">
                      <h4>{quality.title}</h4>
                      <p>{quality.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {profile.email && (
              <button
                className="about-copy-email"
                onClick={copyEmail}
                type="button"
              >
                <Copy size={15} />
                Copy email address
              </button>
            )}
          </div>
        </div>

        {/* DIGITAL CONNECTIONS */}
        <section className="profile-links-section">
          <div className="about-subheading">
            <div>
              <span className="about-small-label">DIGITAL CONNECTIONS</span>
              <h3>Find me elsewhere.</h3>
            </div>

            <span className="about-section-index">CONNECT / 002</span>
          </div>

          <div className="profile-links-heading">
            <span>AVAILABLE CHANNELS</span>
            <span>
              {String(availableLinks.length).padStart(2, '0')} ENTRIES
            </span>
          </div>

          {availableLinks.length > 0 ? (
            <div className="profile-links-grid">
              {availableLinks.map((link) => {
                const Icon = link.icon;
                const isFeaturedProjects =
                  link.label === 'Featured Projects';
                const isCV = link.label === 'Curriculum Vitae';
                const isEmail = link.href.startsWith('mailto:');

                const cardContent = (
                  <>
                    <div className="profile-link-icon">
                      <Icon size={18} strokeWidth={1.7} />
                    </div>

                    <div className="profile-link-information">
                      <h4>{link.label}</h4>
                      <p>{link.description}</p>
                    </div>

                    <div className="profile-link-action">
                      <ArrowUpRight size={16} strokeWidth={1.7} />
                    </div>
                  </>
                );

                if (isFeaturedProjects) {
                  return (
                    <Link
                      to={link.href}
                      key={link.label}
                      className="profile-link-card"
                    >
                      {cardContent}
                    </Link>
                  );
                }

                return (
                  <a
                    href={link.href}
                    key={link.label}
                    className="profile-link-card"
                    target={
                      isEmail || isCV ? undefined : '_blank'
                    }
                    rel={
                      isEmail || isCV
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    download={isCV ? true : undefined}
                  >
                    {cardContent}
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="profile-links-placeholder">
              Digital connections will appear here soon.
            </p>
          )}
        </section>

        {/* CONTACT */}
        <section className="about-contact" id="contact">
          <div className="contact-decoration" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="about-contact-content">
            <span className="about-small-label">THE NEXT CONNECTION</span>

            <h3>
              Let's make <span>something meaningful.</span>
            </h3>

            <p>
              Have an idea, an opportunity or a project worth exploring?
              Let's connect.
            </p>
          </div>

          <button
            type="button"
            className="about-contact-link"
            onClick={handleContactNavigation}
          >
            Get in touch
            <ArrowUpRight size={17} />
          </button>
        </section>

        <footer className="about-page-footer">
          <span>MAKHAKHE & CO.</span>
          <span>LESOTHO · SOUTHERN AFRICA</span>
        </footer>
      </div>
    </section>
  );
}

export default About;
