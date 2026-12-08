
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  Send,
  Sparkles,
  Pencil,
  MessageCircle,
} from 'lucide-react';

import { supabase } from '../../lib/supabase';
import './Contact.css';

const startingPoints = [
  {
    value: 'New project',
    title: 'A new project',
    description: 'I have an idea to bring to life.',
    number: '01',
  },
  {
    value: 'Existing system',
    title: 'Something existing',
    description: 'I want to improve something.',
    number: '02',
  },
  {
    value: 'Strategic guidance',
    title: 'A little direction',
    description: 'I need expert input or advice.',
    number: '03',
  },
  {
    value: 'Early-stage idea',
    title: 'Still figuring it out',
    description: "I'm not sure where to begin.",
    number: '04',
  },
];

const serviceOptions = [
  'Websites & Web Applications',
  'Software & Systems Development',
  'UI/UX & Digital Experiences',
  'Digital Strategy & Technology Advisory',
  'Not sure yet',
];

const steps = [
  { label: 'Your starting point', shortLabel: 'START' },
  { label: 'Areas of interest', shortLabel: 'EXPLORE' },
  { label: 'Your idea', shortLabel: 'YOUR IDEA' },
  { label: 'Your details', shortLabel: 'YOU' },
  { label: 'Review & send', shortLabel: 'REVIEW' },
];

const initialForm = {
  reason: '',
  serviceInterests: [],
  description: '',
  projectLink: '',
  fullName: '',
  email: '',
  organisation: '',
  phone: '',
  contactMethod: 'Email',
  timeline: '',
  consent: false,
};

const transitionVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.22, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.12, ease: 'easeOut' },
  },
};

function Contact() {
  const reduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [reference, setReference] = useState('');

  const progress = ((step + 1) / steps.length) * 100;

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: '',
    }));
  };

  const toggleService = (service) => {
    setForm((current) => {
      const selected = current.serviceInterests;

      if (service === 'Not sure yet') {
        return {
          ...current,
          serviceInterests: selected.includes(service) ? [] : [service],
        };
      }

      const withoutNotSure = selected.filter(
        (item) => item !== 'Not sure yet'
      );

      return {
        ...current,
        serviceInterests: withoutNotSure.includes(service)
          ? withoutNotSure.filter((item) => item !== service)
          : [...withoutNotSure, service],
      };
    });

    setErrors((current) => ({
      ...current,
      serviceInterests: '',
    }));
  };

  const validateStep = () => {
    const nextErrors = {};

    if (step === 0 && !form.reason) {
      nextErrors.reason = 'Please choose a starting point.';
    }

    if (step === 1 && form.serviceInterests.length === 0) {
      nextErrors.serviceInterests = 'Choose at least one area to continue.';
    }

    if (step === 2 && form.description.trim().length < 10) {
      nextErrors.description =
        'Please tell us a little more. At least 10 characters are needed.';
    }

    if (step === 2 && form.projectLink.trim()) {
      try {
        const url = new URL(form.projectLink);

        if (!['http:', 'https:'].includes(url.protocol)) {
          nextErrors.projectLink = 'Please enter a valid website URL.';
        }
      } catch {
        nextErrors.projectLink = 'Please enter a valid website URL.';
      }
    }

    if (step === 3) {
      if (form.fullName.trim().length < 2) {
        nextErrors.fullName = 'Please enter your name.';
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }

      if (
        ['WhatsApp', 'Phone'].includes(form.contactMethod) &&
        !form.phone.trim()
      ) {
        nextErrors.phone = 'Please add a phone number for us to reach you.';
      }

      if (!form.consent) {
        nextErrors.consent =
          'Please confirm that we may use your details to respond.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;

    setSubmissionError('');
    setStep((current) => Math.min(current + 1, 4));
  };

  const previousStep = () => {
    setErrors({});
    setSubmissionError('');
    setStep((current) => Math.max(current - 1, 0));
  };

  const goToStep = (targetStep) => {
    setErrors({});
    setSubmissionError('');
    setStep(targetStep);
  };

  const submitEnquiry = async (event) => {
    event.preventDefault();

    if (!validateStep() || submitting) return;

    setSubmitting(true);
    setSubmissionError('');

    try {
      // Generate a unique enquiry reference.
      const enquiryReference = `MC-${crypto.randomUUID()
        .replaceAll('-', '')
        .slice(0, 8)
        .toUpperCase()}`;

      // Prepare the enquiry data for Supabase.
      const enquiry = {
        reference: enquiryReference,
        reason: form.reason,
        service_interests: form.serviceInterests,
        project_description: form.description.trim(),
        project_link: form.projectLink.trim() || null,
        full_name: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        organisation: form.organisation.trim() || null,
        phone: form.phone.trim() || null,
        contact_method: form.contactMethod,
        timeline: form.timeline || null,
      };

      // Submit the enquiry to the Supabase database.
      const { error } = await supabase
        .from('enquiries')
        .insert(enquiry);

      // Log detailed Supabase errors for debugging.
      if (error) {
        console.error('Supabase insert error:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
          status: error.status,
        });

        throw error;
      }

      // Display the success screen only after a successful insert.
      setReference(enquiryReference);
      setStep(5);

    } catch (error) {
      // Log all available error information.
      console.error('Enquiry submission failed:', {
        name: error?.name,
        message: error?.message,
        code: error?.code,
        details: error?.details,
        hint: error?.hint,
        status: error?.status,
      });

      // Keep the technical error away from website visitors.
      setSubmissionError(
        'We could not submit your enquiry just now. Please try again. Your information has not been confirmed as received.'
      );

    } finally {
      setSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="brief-step-content">
            <div className="brief-question-heading">
              <span className="brief-step-number">01 / GETTING STARTED</span>
              <h2>What brings you here?</h2>
              <p>Choose the option that best describes where you are.</p>
            </div>

            <div className="brief-choice-grid">
              {startingPoints.map((option) => {
                const selected = form.reason === option.value;

                return (
                  <button
                    type="button"
                    key={option.value}
                    className={`brief-choice-card ${selected ? 'selected' : ''}`}
                    onClick={() => updateField('reason', option.value)}
                    aria-pressed={selected}
                  >
                    <span className="brief-choice-number">
                      {option.number}
                    </span>

                    <span className="brief-choice-copy">
                      <strong>{option.title}</strong>
                      <small>{option.description}</small>
                    </span>

                    <span className="brief-choice-indicator">
                      {selected && <Check size={13} />}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="brief-guidance">
              <Sparkles size={13} />
              Still exploring? That's a perfectly good place to start.
            </p>

            {errors.reason && (
              <p className="brief-error" role="alert">{errors.reason}</p>
            )}
          </div>
        );

      case 1:
        return (
          <div className="brief-step-content">
            <div className="brief-question-heading">
              <span className="brief-step-number">02 / WHAT INTERESTS YOU</span>
              <h2>What would you like to explore?</h2>
              <p>Select any areas that catch your interest.</p>
            </div>

            <div className="brief-service-list">
              {serviceOptions.map((service, index) => {
                const selected = form.serviceInterests.includes(service);

                return (
                  <button
                    type="button"
                    key={service}
                    className={`brief-service-option ${selected ? 'selected' : ''}`}
                    onClick={() => toggleService(service)}
                    aria-pressed={selected}
                  >
                    <span className="brief-service-index">
                      0{index + 1}
                    </span>

                    <span className="brief-service-name">{service}</span>

                    <span className="brief-choice-indicator">
                      {selected && <Check size={13} />}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="brief-guidance">
              <Sparkles size={13} />
              Not sure? That's fine. We can figure it out together.
            </p>

            {errors.serviceInterests && (
              <p className="brief-error" role="alert">
                {errors.serviceInterests}
              </p>
            )}
          </div>
        );

      case 2:
        return (
          <div className="brief-step-content">
            <div className="brief-question-heading">
              <span className="brief-step-number">03 / YOUR IDEA</span>
              <h2>Tell us what's on your mind.</h2>
              <p>A few sentences are enough. No technical language needed.</p>
            </div>

            <div className="brief-field">
              <div className="brief-label-row">
                <label className="brief-label" htmlFor="project-description">
                  What's the idea? <span>*</span>
                </label>
                <span className="brief-field-hint">A few sentences is enough</span>
              </div>

              <textarea
                id="project-description"
                className="brief-textarea"
                rows={4}
                maxLength={5000}
                value={form.description}
                onChange={(event) =>
                  updateField('description', event.target.value)
                }
                placeholder="I'd like to create... / I'm experiencing a challenge with... / I need help exploring..."
                aria-describedby="description-meta"
              />

              <div className="brief-field-meta" id="description-meta">
                {errors.description ? (
                  <p className="brief-error" role="alert">
                    {errors.description}
                  </p>
                ) : (
                  <span>Share only what you're comfortable sharing.</span>
                )}

                <small>{form.description.length}/5000</small>
              </div>
            </div>

            <div className="brief-field brief-link-field">
              <div className="brief-label-row">
                <label className="brief-label" htmlFor="project-link">
                  Existing website or project?
                </label>
                <span className="brief-optional">OPTIONAL</span>
              </div>

              <input
                id="project-link"
                className="brief-input"
                type="url"
                value={form.projectLink}
                onChange={(event) =>
                  updateField('projectLink', event.target.value)
                }
                placeholder="https://example.com"
              />

              {errors.projectLink && (
                <p className="brief-error" role="alert">
                  {errors.projectLink}
                </p>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="brief-step-content">
            <div className="brief-question-heading">
              <span className="brief-step-number">04 / THE PERSON BEHIND IT</span>
              <h2>How can we reach you?</h2>
              <p>Just the essentials so we can get back to you.</p>
            </div>

            <div className="brief-field-grid">
              <div className="brief-field">
                <label className="brief-label" htmlFor="full-name">
                  Your name <span>*</span>
                </label>
                <input
                  id="full-name"
                  className="brief-input"
                  value={form.fullName}
                  onChange={(event) =>
                    updateField('fullName', event.target.value)
                  }
                  autoComplete="name"
                  placeholder="Full name"
                />
                {errors.fullName && (
                  <p className="brief-error" role="alert">{errors.fullName}</p>
                )}
              </div>

              <div className="brief-field">
                <label className="brief-label" htmlFor="email">
                  Email address <span>*</span>
                </label>
                <input
                  id="email"
                  className="brief-input"
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    updateField('email', event.target.value)
                  }
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="brief-error" role="alert">{errors.email}</p>
                )}
              </div>

              <div className="brief-field">
                <label className="brief-label" htmlFor="organisation">
                  Organisation <span className="brief-optional">OPTIONAL</span>
                </label>
                <input
                  id="organisation"
                  className="brief-input"
                  value={form.organisation}
                  onChange={(event) =>
                    updateField('organisation', event.target.value)
                  }
                  autoComplete="organization"
                  placeholder="Business or organisation"
                />
              </div>

              <div className="brief-field">
                <label className="brief-label" htmlFor="phone">
                  Phone number <span className="brief-optional">OPTIONAL</span>
                </label>
                <input
                  id="phone"
                  className="brief-input"
                  type="tel"
                  value={form.phone}
                  onChange={(event) =>
                    updateField('phone', event.target.value)
                  }
                  autoComplete="tel"
                  placeholder="+266 ..."
                />
                {errors.phone && (
                  <p className="brief-error" role="alert">{errors.phone}</p>
                )}
              </div>

              <div className="brief-field">
                <label className="brief-label" htmlFor="contact-method">
                  Preferred contact
                </label>
                <select
                  id="contact-method"
                  className="brief-input"
                  value={form.contactMethod}
                  onChange={(event) =>
                    updateField('contactMethod', event.target.value)
                  }
                >
                  <option>Email</option>
                  <option>WhatsApp</option>
                  <option>Phone</option>
                </select>
              </div>

              <div className="brief-field">
                <label className="brief-label" htmlFor="timeline">
                  When would you like to begin?
                </label>
                <select
                  id="timeline"
                  className="brief-input"
                  value={form.timeline}
                  onChange={(event) =>
                    updateField('timeline', event.target.value)
                  }
                >
                  <option value="">No specific timeline</option>
                  <option>As soon as possible</option>
                  <option>Within 1 month</option>
                  <option>Within 1–3 months</option>
                  <option>Within 3–6 months</option>
                  <option>More than 6 months</option>
                  <option>Just exploring</option>
                </select>
              </div>
            </div>

            <label className="brief-consent">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(event) =>
                  updateField('consent', event.target.checked)
                }
              />
              <span>
                Makhakhe & Co. may use these details to review and respond to
                my enquiry.
              </span>
            </label>

            {errors.consent && (
              <p className="brief-error" role="alert">{errors.consent}</p>
            )}
          </div>
        );

      case 4:
        return (
          <div className="brief-step-content">
            <div className="brief-question-heading">
              <span className="brief-step-number">05 / FINAL CHECK</span>
              <h2>Ready when you are.</h2>
              <p>Take a quick look. You can still edit anything.</p>
            </div>

            <div className="brief-review">
              <ReviewItem
                title="Starting point"
                value={form.reason}
                onEdit={() => goToStep(0)}
              />

              <ReviewItem
                title="Areas of interest"
                value={form.serviceInterests.join(', ')}
                onEdit={() => goToStep(1)}
              />

              <ReviewItem
                title="Your idea"
                value={form.description}
                onEdit={() => goToStep(2)}
              />

              {form.projectLink && (
                <ReviewItem
                  title="Project link"
                  value={form.projectLink}
                  onEdit={() => goToStep(2)}
                />
              )}

              <ReviewItem
                title="Your details"
                value={`${form.fullName} · ${form.email}`}
                onEdit={() => goToStep(3)}
              />

              <ReviewItem
                title="Preferred contact"
                value={`${form.contactMethod}${form.phone ? ` · ${form.phone}` : ''}`}
                onEdit={() => goToStep(3)}
              />

              {form.timeline && (
                <ReviewItem
                  title="Timeline"
                  value={form.timeline}
                  onEdit={() => goToStep(3)}
                />
              )}
            </div>

            <div className="brief-review-note">
              <MessageCircle size={15} />
              <span>
                We'll review your enquiry and get back to you using your
                preferred contact method.
              </span>
            </div>

            {submissionError && (
              <p className="brief-error brief-submit-error" role="alert">
                {submissionError}
              </p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (step === 5) {
    return (
      <main className="contact-page">
        <motion.section
          className="contact-shell contact-success glass-panel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
        >
          <motion.div
            className="brief-success-icon"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            <CheckCircle2 size={32} strokeWidth={1.4} />
          </motion.div>

          <span className="brief-eyebrow">ENQUIRY RECEIVED</span>

          <h1>
            This is where
            <br />
            <span>something begins.</span>
          </h1>

          <p>
            Thank you for reaching out. Your enquiry has been submitted
            successfully. We'll review what you've shared and use your
            preferred contact method to respond.
          </p>

          <div className="brief-reference">
            <small>YOUR ENQUIRY REFERENCE</small>
            <strong>{reference}</strong>
          </div>

          <Link to="/" className="brief-home-link">
            <ArrowLeft size={15} /> Back to homepage
          </Link>
        </motion.section>
      </main>
    );
  }

  return (
    <main className="contact-page">
      <div className="contact-background-glow contact-glow-one" />
      <div className="contact-background-glow contact-glow-two" />

      <section className="contact-shell">
        <div className="contact-topbar">
          <Link to="/" className="contact-home-back">
            <ArrowLeft size={15} />
            <span>Back to home</span>
          </Link>

          <span className="contact-topbar-label">
            <span className="contact-topbar-dot" />
            PROJECT ENQUIRY
          </span>
        </div>

        <motion.header
          className="contact-heading"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <span className="brief-eyebrow">
            MAKHAKHE & CO. <span className="brief-heading-divider">/</span> LET'S BEGIN
          </span>

          <h1>
            Good ideas need
            <br />
            <span>somewhere to begin.</span>
          </h1>

          <p>
            A project, a challenge, or an idea taking shape.
            Let's start with a conversation.
          </p>
          <div className="contact-heading-meta">
            <span className="contact-heading-meta-line" />
            <span>DESIGN · SYSTEMS · TECHNOLOGY</span>
          </div>
        </motion.header>

        <motion.div
          className="brief-panel glass-panel"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <div className="brief-progress-top">
            <div className="brief-progress-copy">
              <span className="brief-progress-kicker">YOUR PROJECT BRIEF</span>
              <span className="brief-step-count">
                {String(step + 1).padStart(2, '0')}
                <span> / 05</span>
              </span>
            </div>

            <div className="brief-time-estimate">
              <Clock3 size={13} />
              <span>About 2 minutes</span>
            </div>
          </div>

          <div
            className="brief-progress-track"
            role="progressbar"
            aria-label="Enquiry progress"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={progress}
          >
            <span style={{ width: `${progress}%` }} />
          </div>

          <div className="brief-progress-status">
            <span>{steps[step].label}</span>
            <span>
              {Math.round(progress)}% complete
            </span>
          </div>

          <form onSubmit={submitEnquiry} noValidate>
            <div className="brief-content-window">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  variants={transitionVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={reduceMotion ? { duration: 0 } : undefined}
                >
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="brief-navigation">
              {step > 0 ? (
                <button
                  type="button"
                  className="brief-back"
                  onClick={previousStep}
                  disabled={submitting}
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>
              ) : (
                <span className="brief-navigation-spacer" />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  className="brief-continue"
                  onClick={nextStep}
                >
                  <span>Continue</span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  type="submit"
                  className="brief-continue"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <LoaderCircle className="brief-spinner" size={15} />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send enquiry</span>
                      <Send size={14} />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </motion.div>

        <motion.div
          className="contact-reassurance"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <span className="contact-reassurance-dot" />
          <span>
            No pressure. No need to have everything figured out.
            Just a conversation about what's possible.
          </span>
        </motion.div>
      </section>
    </main>
  );
}

function ReviewItem({ title, value, onEdit }) {
  return (
    <div className="brief-review-item">
      <div className="brief-review-copy">
        <small>{title}</small>
        <p>{value}</p>
      </div>

      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${title}`}
      >
        <Pencil size={12} />
        <span>Edit</span>
      </button>
    </div>
  );
}

export default Contact;
