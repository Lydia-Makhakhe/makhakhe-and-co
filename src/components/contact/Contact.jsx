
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
  LoaderCircle,
  Send,
  Sparkles,
} from 'lucide-react';

import { supabase } from '../../lib/supabase';
import './Contact.css';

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

const startingPoints = [
  {
    value: 'New project',
    number: '01',
    title: 'A new project',
    description: 'I have an idea I want to bring to life.',
  },
  {
    value: 'Existing system',
    number: '02',
    title: 'Something existing',
    description: 'I want to improve or build on something.',
  },
  {
    value: 'Strategic guidance',
    number: '03',
    title: 'A little direction',
    description: 'I need expert input or a fresh perspective.',
  },
  {
    value: 'Early-stage idea',
    number: '04',
    title: 'Still figuring it out',
    description: 'I have a thought, but need help shaping it.',
  },
];

const serviceOptions = [
  'Websites & Web Applications',
  'Software & Systems Development',
  'UI/UX & Digital Experiences',
  'Digital Strategy & Technology Advisory',
  'Not sure yet',
];

const timelineOptions = [
  'As soon as possible',
  'Within 1–3 months',
  'Within 3–6 months',
  'Just exploring for now',
];

const steps = [
  'Your starting point',
  'What you need',
  'Make the connection',
];

function scrollToTop() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'instant',
  });

  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function SelectionCard({
  selected,
  onClick,
  number,
  title,
  description,
}) {
  return (
    <button
      type="button"
      className={`contact-selection-card ${selected ? 'selected' : ''}`}
      onClick={onClick}
      aria-pressed={selected}
    >
      <span className="selection-number">{number}</span>

      <span className="selection-copy">
        <span className="selection-title">{title}</span>
        <span className="selection-description">{description}</span>
      </span>

      <span className="selection-indicator">
        {selected && <Check size={15} strokeWidth={2.5} />}
      </span>
    </button>
  );
}

function ServiceOption({ value, selected, onClick }) {
  return (
    <button
      type="button"
      className={`contact-service-option ${selected ? 'selected' : ''}`}
      onClick={onClick}
      aria-pressed={selected}
    >
      <span className="service-checkbox">
        {selected && <Check size={13} strokeWidth={2.5} />}
      </span>

      <span>{value}</span>
    </button>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
}) {
  return (
    <label className="contact-field">
      <span className="field-label">
        {label}
        {required && <span className="required-mark">*</span>}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete={
          name === 'fullName'
            ? 'name'
            : name === 'email'
              ? 'email'
              : name === 'phone'
                ? 'tel'
                : name === 'organisation'
                  ? 'organization'
                  : 'off'
        }
      />
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [enquiryReference, setEnquiryReference] = useState('');

  const shouldReduceMotion = useReducedMotion();

  const updateForm = (name, value) => {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
  };

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;

    updateForm(name, type === 'checkbox' ? checked : value);
  };

  const toggleService = (service) => {
    setForm((previous) => {
      const current = previous.serviceInterests;

      if (service === 'Not sure yet') {
        return {
          ...previous,
          serviceInterests: current.includes(service) ? [] : [service],
        };
      }

      const withoutNotSure = current.filter(
        (item) => item !== 'Not sure yet'
      );

      return {
        ...previous,
        serviceInterests: withoutNotSure.includes(service)
          ? withoutNotSure.filter((item) => item !== service)
          : [...withoutNotSure, service],
      };
    });

    setError('');
  };

  const validateStep = () => {
    if (currentStep === 0 && !form.reason) {
      setError('Choose the option that best describes where you are.');
      return false;
    }

    if (currentStep === 1 && form.serviceInterests.length === 0) {
      setError('Select at least one area you would like help with.');
      return false;
    }

    if (currentStep === 2) {
      if (!form.fullName.trim() || form.fullName.trim().length < 2) {
        setError('Please enter your name.');
        return false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(form.email.trim())) {
        setError('Please enter a valid email address.');
        return false;
      }

      if (
        form.contactMethod !== 'Email' &&
        !form.phone.trim()
      ) {
        setError(
          'Please provide a phone number for your preferred contact method.'
        );
        return false;
      }

      if (form.projectLink.trim()) {
        try {
          new URL(form.projectLink.trim());
        } catch {
          setError(
            'Please enter a valid website link, including https://.'
          );
          return false;
        }
      }

      if (!form.consent) {
        setError(
          'Please confirm that we may use your details to respond to your enquiry.'
        );
        return false;
      }
    }

    setError('');
    return true;
  };

  const goNext = () => {
    if (!validateStep()) return;

    setCurrentStep((previous) => Math.min(previous + 1, 2));
  };

  const goBack = () => {
    setError('');
    setCurrentStep((previous) => Math.max(previous - 1, 0));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateStep() || isSubmitting) return;

    setIsSubmitting(true);
    setError('');

    const reference = `MC-${crypto.randomUUID()
      .replaceAll('-', '')
      .slice(0, 8)
      .toUpperCase()}`;

    try {
      const { error: submissionError } = await supabase
        .from('enquiries')
        .insert([
          {
            reference,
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
          },
        ]);

      if (submissionError) {
        throw submissionError;
      }

      setEnquiryReference(reference);
      setSuccess(true);
    } catch (submissionError) {
      console.error('Enquiry submission failed:', submissionError);

      setError(
        'We could not submit your enquiry just now. Please try again. Your information has not been confirmed as received.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setCurrentStep(0);
    setError('');
    setSuccess(false);
    setEnquiryReference('');
  };

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      };

  if (success) {
    return (
      <main className="contact-page contact-success-page">
        <div className="contact-shell success-shell">
          <motion.div
            className="contact-success-card"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
          >
            <div className="success-icon">
              <CheckCircle2 size={34} strokeWidth={1.5} />
            </div>

            <span className="contact-eyebrow">ENQUIRY RECEIVED</span>

            <h1>Your conversation starts here.</h1>

            <p>
              Thank you for reaching out. Your enquiry has been received
              successfully. We’ll be in touch using your preferred contact
              method.
            </p>

            <div className="success-reference">
              <span>YOUR REFERENCE</span>
              <strong>{enquiryReference}</strong>
            </div>

            <div className="success-actions">
              <Link
                to="/"
                className="contact-primary-button"
                onClick={scrollToTop}
              >
                Back to home <ArrowRight size={16} />
              </Link>

              <button
                type="button"
                className="contact-text-button"
                onClick={resetForm}
              >
                Send another enquiry
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="contact-page">
      <div className="contact-shell">

        {/* BACK TO HOME */}

        <div className="contact-home-navigation">
          <Link
            to="/"
            className="contact-home-button"
            onClick={scrollToTop}
            aria-label="Return to the home page"
          >
            <ArrowLeft size={16} />
            <span>Back to home</span>
          </Link>
        </div>

        {/* CONTACT INTRODUCTION */}

        <header className="contact-heading">
          <div className="contact-eyebrow">
            <span className="eyebrow-dot" />
            LET'S MAKE SOMETHING HAPPEN
          </div>

          <h1>
            Good ideas need
            <br />
            somewhere to <span>begin.</span>
          </h1>

          <p>
            Whether you have a clear vision, an existing challenge or just
            a thought taking shape, let's work out the next step together.
          </p>

          <div className="contact-heading-note">
            <Sparkles size={15} />
            <span>
              Every good project starts with a conversation.
            </span>
          </div>
        </header>

        {/* CONTACT FORM */}

        <section className="contact-form-panel">
          <div className="contact-form-top">
            <div>
              <span className="form-kicker">START A CONVERSATION</span>
              <h2>{steps[currentStep]}</h2>
            </div>

            <div
              className="step-counter"
              aria-label={`Step ${currentStep + 1} of 3`}
            >
              <span>{String(currentStep + 1).padStart(2, '0')}</span>
              <span className="step-divider">/</span>
              <span className="step-total">03</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentStep}
                className="contact-step-content"
                initial={
                  shouldReduceMotion ? false : { opacity: 0, x: 12 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: 0, x: -12 }
                }
                transition={transition}
              >
                {currentStep === 0 && (
                  <div className="step-section">
                    <div className="step-intro">
                      <h3>What brings you here?</h3>
                      <p>
                        Choose the starting point that feels closest to your
                        situation.
                      </p>
                    </div>

                    <div className="starting-points-grid">
                      {startingPoints.map((option) => (
                        <SelectionCard
                          key={option.value}
                          number={option.number}
                          title={option.title}
                          description={option.description}
                          selected={form.reason === option.value}
                          onClick={() =>
                            updateForm('reason', option.value)
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="step-section">
                    <div className="step-intro">
                      <h3>Where could we help?</h3>
                      <p>
                        Select as many areas as you need. You can always
                        refine things later.
                      </p>
                    </div>

                    <div className="services-grid">
                      {serviceOptions.map((service) => (
                        <ServiceOption
                          key={service}
                          value={service}
                          selected={form.serviceInterests.includes(service)}
                          onClick={() => toggleService(service)}
                        />
                      ))}
                    </div>

                    <label className="contact-field description-field">
                      <span className="field-label">
                        A little more context
                        <span className="optional-label">OPTIONAL</span>
                      </span>

                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleInputChange}
                        placeholder="Tell us a little about what you have in mind..."
                        rows={3}
                      />
                    </label>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="step-section">
                    <div className="step-intro">
                      <h3>Let's make the connection.</h3>
                      <p>
                        Just a few details so we know who we're speaking
                        with.
                      </p>
                    </div>

                    <div className="contact-fields-grid">
                      <Field
                        label="Your name"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleInputChange}
                        placeholder="Full name"
                        required
                      />

                      <Field
                        label="Email address"
                        name="email"
                        value={form.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        type="email"
                        required
                      />

                      <Field
                        label="Organisation"
                        name="organisation"
                        value={form.organisation}
                        onChange={handleInputChange}
                        placeholder="Company or organisation"
                      />

                      <Field
                        label="Phone number"
                        name="phone"
                        value={form.phone}
                        onChange={handleInputChange}
                        placeholder="Your phone number"
                        type="tel"
                      />

                      <Field
                        label="Website or project link"
                        name="projectLink"
                        value={form.projectLink}
                        onChange={handleInputChange}
                        placeholder="https://"
                      />

                      <label className="contact-field">
                        <span className="field-label">
                          When are you looking to start?
                        </span>

                        <select
                          name="timeline"
                          value={form.timeline}
                          onChange={handleInputChange}
                        >
                          <option value="">No fixed timeline</option>

                          {timelineOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="contact-preference">
                      <span className="field-label">
                        How should we reach you?
                      </span>

                      <div className="contact-method-options">
                        {['Email', 'WhatsApp', 'Phone'].map((method) => (
                          <button
                            key={method}
                            type="button"
                            className={`contact-method-option ${
                              form.contactMethod === method
                                ? 'selected'
                                : ''
                            }`}
                            onClick={() =>
                              updateForm('contactMethod', method)
                            }
                            aria-pressed={form.contactMethod === method}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="contact-summary">
                      <div className="summary-heading">
                        <span>YOUR STARTING POINT</span>

                        <button
                          type="button"
                          onClick={() => setCurrentStep(0)}
                        >
                          Edit
                        </button>
                      </div>

                      <p>
                        {
                          startingPoints.find(
                            (item) => item.value === form.reason
                          )?.title
                        }
                      </p>

                      <div className="summary-heading summary-services-heading">
                        <span>AREAS OF INTEREST</span>

                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                        >
                          Edit
                        </button>
                      </div>

                      <p>{form.serviceInterests.join(' · ')}</p>
                    </div>

                    <label className="contact-consent">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={form.consent}
                        onChange={handleInputChange}
                      />

                      <span className="consent-check">
                        <Check size={12} />
                      </span>

                      <span>
                        I agree that Makhakhe & Co. may use my details to
                        respond to this enquiry.
                      </span>
                    </label>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {error && (
              <div className="contact-error" role="alert">
                {error}
              </div>
            )}

            <div className="contact-form-footer">
              {currentStep > 0 ? (
                <button
                  type="button"
                  className="contact-back-button"
                  onClick={goBack}
                  disabled={isSubmitting}
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
              ) : (
                <span className="form-footer-hint">
                  <span className="required-mark">*</span>
                  Required information
                </span>
              )}

              {currentStep < 2 ? (
                <button
                  type="button"
                  className="contact-primary-button"
                  onClick={goNext}
                >
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="submit"
                  className="contact-primary-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle
                        className="loading-icon"
                        size={16}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send enquiry <Send size={15} />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
