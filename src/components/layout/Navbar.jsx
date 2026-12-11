/* eslint-disable react-hooks/refs */

import { useState, useEffect, useRef } from 'react';

import {
  motion,
  AnimatePresence,
} from 'framer-motion';

import {
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
  Music2,
} from 'lucide-react';

import {
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import { useThemeLanguage } from '../../context/useThemeLanguage';

import './Navbar.css';

/* =========================================
   NAVIGATION LINKS
========================================= */

const navigationLinks = [
  { label: 'Home', to: '/' },
  {
    label: 'Services',
    to: '/#services',
    section: 'services',
  },
  {
    label: 'Our Work',
    to: '/#work',
    section: 'work',
  },
  { label: 'About', to: '/about' },
];

/* =========================================
   AUDIO CONFIGURATION
========================================= */

const MUSIC_SOURCE = '/audio/site-music.mp3';

const MUSIC_VOLUME = 0.22;

// Audio transition durations in milliseconds.
const MUSIC_FADE_IN = 1600;
const MUSIC_FADE_OUT = 1200;

/* =========================================
   NAVBAR
========================================= */

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [musicError, setMusicError] = useState(false);

  const audioRef = useRef(null);

  // Tracks whether music should currently be playing.
  const musicRequestedRef = useRef(false);

  // Stores the current animation frame.
  const fadeAnimationRef = useRef(null);

  const { toggleTheme, isDark } = useThemeLanguage();

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  /* =========================================
     AUDIO FADE CONTROLLER

     Gradually changes the audio volume using
     requestAnimationFrame.

     Smoothstep easing creates a gentle
     acceleration and deceleration.
  ========================================= */

  const fadeAudio = (
    targetVolume,
    duration,
    pauseAtEnd = false
  ) => {
    const audio = audioRef.current;

    if (!audio) return;

    // Stop any previous volume animation.
    if (fadeAnimationRef.current !== null) {
      window.cancelAnimationFrame(
        fadeAnimationRef.current
      );

      fadeAnimationRef.current = null;
    }

    const startVolume = audio.volume;
    const startTime = performance.now();

    const animateFade = (currentTime) => {
      // Ignore outdated animations.
      const shouldBePlaying = targetVolume > 0;

      if (
        musicRequestedRef.current !== shouldBePlaying
      ) {
        return;
      }

      const elapsed = currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      // Smoothstep easing.
      const easedProgress =
        progress * progress * (3 - 2 * progress);

      // Interpolate between current and target volume.
      audio.volume =
        startVolume +
        (targetVolume - startVolume) * easedProgress;

      if (progress < 1) {
        fadeAnimationRef.current =
          window.requestAnimationFrame(animateFade);

        return;
      }

      audio.volume = targetVolume;
      fadeAnimationRef.current = null;

      // Only pause after the fade-out has completed.
      if (
        pauseAtEnd &&
        !musicRequestedRef.current
      ) {
        audio.pause();
        audio.volume = MUSIC_VOLUME;
      }
    };

    fadeAnimationRef.current =
      window.requestAnimationFrame(animateFade);
  };

  /* =========================================
     AUDIO INITIALISATION

     Playback remains off until the visitor
     deliberately activates the music button.
  ========================================= */

  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = MUSIC_VOLUME;
    }

    return () => {
      if (fadeAnimationRef.current !== null) {
        window.cancelAnimationFrame(
          fadeAnimationRef.current
        );
      }

      musicRequestedRef.current = false;

      audio?.pause();
    };
  }, []);

  /* =========================================
     MUSIC TOGGLE

     Supports reversing a fade while it is
     already in progress.
  ========================================= */

  const handleMusicToggle = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    // React state controls the button. The ref tracks audio intent.
    const shouldPlay = !musicEnabled;

    musicRequestedRef.current = shouldPlay;
    setMusicEnabled(shouldPlay);

    if (shouldPlay) {
      try {
        setMusicError(false);

        // Start playback silently if currently paused.
        if (audio.paused) {
          audio.volume = 0;

          await audio.play();
        }

        // Fade into the configured volume.
        fadeAudio(
          MUSIC_VOLUME,
          MUSIC_FADE_IN
        );
      } catch (error) {
        console.error(
          'Music playback failed:',
          error
        );

        musicRequestedRef.current = false;

        if (fadeAnimationRef.current !== null) {
          window.cancelAnimationFrame(
            fadeAnimationRef.current
          );

          fadeAnimationRef.current = null;
        }

        audio.pause();
        audio.volume = MUSIC_VOLUME;

        setMusicPlaying(false);
        setMusicEnabled(false);
        setMusicError(true);
      }

      return;
    }

    // Fade out before pausing.
    fadeAudio(
      0,
      MUSIC_FADE_OUT,
      true
    );
  };

  /* =========================================
     AUDIO ERROR HANDLING
  ========================================= */

  const handleMusicError = () => {
    if (fadeAnimationRef.current !== null) {
      window.cancelAnimationFrame(
        fadeAnimationRef.current
      );

      fadeAnimationRef.current = null;
    }

    musicRequestedRef.current = false;

    setMusicPlaying(false);
    setMusicEnabled(false);
    setMusicError(true);
  };

  /* =========================================
     DIRECT SECTION NAVIGATION
  ========================================= */

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (!section) return;

    const sectionPosition =
      section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: sectionPosition,
      behavior: 'auto',
    });
  };

  /* =========================================
     HANDLE SECTION LINKS
  ========================================= */

  const handleSectionNavigation = (event, link) => {
    event.preventDefault();

    closeMenu();

    const targetHash = `#${link.section}`;

    if (
      location.pathname === '/' &&
      location.hash === targetHash
    ) {
      scrollToSection(link.section);
      return;
    }

    navigate(link.to);
  };

  /* =========================================
     HANDLE HASH NAVIGATION
  ========================================= */

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) {
      return;
    }

    const sectionId = decodeURIComponent(
      location.hash.substring(1)
    );

    let firstFrame;
    let secondFrame;

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        scrollToSection(sectionId);
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);

      if (secondFrame) {
        window.cancelAnimationFrame(secondFrame);
      }
    };
  }, [location.pathname, location.hash]);

  /* =========================================
     NAVIGATION LINK RENDERER
  ========================================= */

  const renderNavigationLink = (link, mobile = false) => {
    const className = mobile
      ? 'mobile-menu-link'
      : 'navbar-link';

    if (link.section) {
      return (
        <a
          href={link.to}
          className={className}
          onClick={(event) =>
            handleSectionNavigation(event, link)
          }
        >
          {link.label}
        </a>
      );
    }

    return (
      <Link
        to={link.to}
        className={className}
        onClick={closeMenu}
      >
        {link.label}
      </Link>
    );
  };

  /* =========================================
     MUSIC CONTROL
  ========================================= */

  const renderMusicControl = (mobile = false) => {
    const className = mobile
      ? 'music-toggle music-toggle--mobile'
      : 'music-toggle';

    return (
      <button
        className={`${className} ${
          musicPlaying ? 'is-playing' : ''
        }`}
        onClick={handleMusicToggle}
        type="button"
        aria-label={
          musicError
            ? 'Music unavailable. Try again'
            : musicPlaying
              ? 'Turn background music off'
              : 'Turn background music on'
        }
        aria-pressed={musicRequestedRef.current}
        title={
          musicError
            ? 'Music could not be loaded'
            : musicPlaying
              ? 'Turn music off'
              : 'Turn music on'
        }
      >
        <Music2
          className="music-toggle-icon"
          size={mobile ? 19 : 17}
          strokeWidth={1.8}
        />

        <span
          className="music-toggle-equalizer"
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>
      </button>
    );
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <header className="navbar">

      {/* BACKGROUND MUSIC PLAYER */}

      <audio
        ref={audioRef}
        src={MUSIC_SOURCE}
        loop
        preload="none"
        onPlay={() => {
          setMusicPlaying(true);
          setMusicError(false);
        }}
        onPause={() => {
          setMusicPlaying(false);
        }}
        onError={handleMusicError}
      />

      <div className="navbar-container">

        {/* BRAND */}

        <Link
          to="/"
          className="navbar-brand"
          onClick={closeMenu}
          aria-label="Makhakhe and Co. home"
        >
          <span className="brand-name">
            MAKHAKHE <span className="brand-amp">&</span> CO.
          </span>

          <span className="brand-subtitle">
            SOFTWARE & SYSTEMS DEVELOPMENT
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav
          className="navbar-links"
          aria-label="Main navigation"
        >
          {navigationLinks.map((link) => (
            <span key={link.label}>
              {renderNavigationLink(link)}
            </span>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}

        <div className="navbar-actions">

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            type="button"
          >
            {isDark ? (
              <Sun size={17} />
            ) : (
              <Moon size={17} />
            )}
          </button>

          {renderMusicControl()}

          <Link
            to="/contact"
            className="navbar-contact"
            onClick={closeMenu}
          >
            <span>Start a project</span>
            <ArrowUpRight size={16} />
          </Link>

        </div>

        {/* MOBILE ACTIONS */}

        <div className="navbar-mobile-actions">

          <button
            className="mobile-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            type="button"
          >
            {isDark ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>

          // eslint-disable-next-line react-hooks/refs
          {renderMusicControl(true)}

          <button
            className="navbar-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            type="button"
          >
            {menuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}
          </button>

        </div>

      </div>

      {/* MOBILE NAVIGATION */}

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.28,
              ease: 'easeInOut',
            }}
          >
            <div className="mobile-menu-links">
              {navigationLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {renderNavigationLink(link, true)}
                </motion.div>
              ))}
            </div>

            <div className="mobile-menu-bottom">

              <Link
                to="/contact"
                className="mobile-menu-contact"
                onClick={closeMenu}
              >
                <span>Start a project</span>
                <ArrowUpRight size={17} />
              </Link>

            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </header>
  );
}

export default Navbar;
