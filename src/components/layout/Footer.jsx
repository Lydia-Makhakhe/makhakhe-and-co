
import { useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

import './Footer.css';

const footerLinks = [
  { label: 'Home', to: '/', target: null },
  { label: 'Services', to: '/#services', target: 'services' },
  { label: 'Our Work', to: '/#work', target: 'work' },
  { label: 'About Us', to: '/about', target: null },
];

function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const location = useLocation();

  const handleFooterNavigation = useCallback(
    (event, to, targetId = null) => {
      event.preventDefault();

      const [pathname, hash] = to.split('#');
      const destinationPath = pathname || '/';
      const destinationHash = targetId || hash || null;

      if (
        location.pathname !== destinationPath ||
        (location.hash || '') !==
          (destinationHash ? `#${destinationHash}` : '')
      ) {
        navigate(to);
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (destinationHash) {
            const target = document.getElementById(destinationHash);

            if (target) {
              const top =
                target.getBoundingClientRect().top + window.scrollY;

              window.scrollTo({ top, behavior: 'auto' });
              return;
            }
          }

          window.scrollTo({ top: 0, behavior: 'auto' });
        });
      });
    },
    [location.hash, location.pathname, navigate]
  );

  const handleBackToTop = useCallback(
    (event) => {
      event.preventDefault();

      if (location.pathname !== '/') navigate('/');

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
        });
      });
    },
    [location.pathname, navigate]
  );

  return (
    <footer className="site-footer" id="site-footer">
      <div className="services-transition footer-transition" aria-hidden="true">
        <span className="services-transition-line" />
        <span className="services-transition-light" />
      </div>

      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand-section">
            <Link
              to="/"
              className="footer-brand"
              onClick={(event) => handleFooterNavigation(event, '/')}
            >
              <span className="footer-brand-name">
                MAKHAKHE <span>& CO.</span>
              </span>

              <span className="footer-brand-subtitle">
                SOFTWARE &amp; SYSTEMS DEVELOPMENT
              </span>
            </Link>

            <p className="footer-description">
              We bring ideas to life through thoughtful engineering,
              purposeful design, and digital experiences built to move
              businesses forward.
            </p>

            <div className="footer-location">
              <span className="footer-location-dot" />
              <span>Lesotho · Working beyond borders</span>
            </div>
          </div>

          <div className="footer-navigation">
            <div className="footer-link-group">
              <h3>Explore</h3>

              <ul>
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={(event) =>
                        handleFooterNavigation(
                          event,
                          link.to,
                          link.target
                        )
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-contact">
              <h3>Have something in mind?</h3>

              <p>Let's explore what we can build together.</p>

              <Link
                to="/#services"
                className="footer-contact-link"
                onClick={(event) =>
                  handleFooterNavigation(
                    event,
                    '/#services',
                    'services'
                  )
                }
              >
                <span>Explore our services</span>
                <ArrowUpRight size={16} strokeWidth={1.7} />
              </Link>

              <Link
                to="/contact"
                className="footer-contact-link footer-conversation-link"
                onClick={(event) =>
                  handleFooterNavigation(event, '/contact')
                }
              >
                <span>Start a conversation</span>
                <ArrowUpRight size={16} strokeWidth={1.7} />
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-statement">
          <p>
            Ideas deserve to be <span>engineered.</span>
          </p>

          <span
            className="footer-statement-decoration"
            aria-hidden="true"
          >
            M&amp;C
          </span>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Makhakhe &amp; Co. All rights reserved.
          </p>

          <p className="footer-bottom-note">
            Built with intention.
          </p>

          <Link
            to="/"
            className="footer-back-to-top"
            onClick={handleBackToTop}
          >
            Back to top
            <ArrowUp size={15} strokeWidth={1.7} />
          </Link>
        </div>

        {/* MUSIC ATTRIBUTION */}
        <div className="footer-music-credit">
          <span className="footer-music-credit-label">
            BACKGROUND MUSIC
          </span>

          <span className="footer-music-credit-text">
            <a
              href="https://freelofi.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Music by Purrple Cat
            </a>

            <span className="footer-music-license">
              {' '}· Licensed under CC BY 4.0
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
