import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { CAFE_INFO } from '../config/bookingConfig';
import { easingEntrance } from '../motionTokens';

interface ContactPageProps {
  reducedMotion: boolean;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const ContactPage: React.FC<ContactPageProps> = ({ reducedMotion }) => {
  const [form, setForm] = useState<FormData>({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};
    if (!data.name.trim()) errs.name = 'Name is required';
    if (!data.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Please enter a valid email';
    if (data.phone && !/^[+\d\s()-]{7,20}$/.test(data.phone)) errs.phone = 'Please enter a valid phone number';
    if (!data.subject.trim()) errs.subject = 'Subject is required';
    if (!data.message.trim()) errs.message = 'Message is required';
    else if (data.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
    return errs;
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(form));
  };

  const handleChange = (field: keyof FormData, value: string) => {
    const newForm = { ...form, [field]: value };
    setForm(newForm);
    if (touched[field]) {
      setErrors(validate(newForm));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, subject: true, message: true });

    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputClasses = (field: keyof FormData) =>
    `w-full bg-surface-card border ${
      touched[field] && errors[field]
        ? 'border-red-400 focus:ring-red-400/30'
        : 'border-accent-dividerLine/30 focus:ring-brand-coffeeBrown/20'
    } rounded-2xl px-5 py-3.5 font-body text-[14px] text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:border-brand-coffeeBrown transition-all duration-200`;

  if (submitted) {
    return (
      <PageTransition>
        <section className="max-w-[600px] mx-auto px-6 py-24 md:py-32 text-center" aria-label="Message sent">
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: easingEntrance }}
            className="bg-surface-card rounded-[32px] p-10 shadow-cardLift border border-accent-dividerLine/15"
          >
            <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-display font-semibold text-text-primary text-[28px] mb-3">Message Sent!</h1>
            <p className="font-body text-text-secondary text-[14.5px] leading-relaxed mb-8">
              Thank you for reaching out. We'll get back to you within 24 hours. In the meantime, feel free to visit us or give us a call.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${CAFE_INFO.phoneRaw}`}
                className="bg-brand-cta text-text-onDark rounded-full px-6 py-3 font-body font-medium text-[13px] tracking-[0.03em] hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 shadow-soft focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
              >
                Call Us
              </a>
              <a
                href={`https://wa.me/${CAFE_INFO.phoneRaw.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-surface-card text-text-primary border border-accent-dividerLine/30 rounded-full px-6 py-3 font-body font-medium text-[13px] tracking-[0.03em] hover:bg-accent-iconCircleBg active:scale-[0.97] transition-all duration-200 shadow-soft focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
              >
                WhatsApp Us
              </a>
            </div>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); setTouched({}); }}
              className="mt-6 font-body text-brand-coffeeBrown text-[13px] underline hover:text-brand-terracotta transition-colors cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta rounded"
            >
              Send another message
            </button>
          </motion.div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24" aria-label="Contact us">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easingEntrance }}
          className="text-center mb-16"
        >
          <span className="font-body text-brand-terracotta text-[11.5px] font-semibold tracking-[0.06em] uppercase mb-3 block">
            Contact
          </span>
          <h1 className="font-display font-semibold text-text-primary text-[40px] sm:text-[52px] leading-tight tracking-[-0.02em] mb-4">
            Get in Touch
          </h1>
          <p className="font-body text-text-secondary text-[14.5px] leading-relaxed max-w-[520px] mx-auto">
            Have a question, feedback, or just want to say hello? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easingEntrance }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block font-body text-text-primary text-[13px] font-medium mb-2">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    placeholder="Your name"
                    className={inputClasses('name')}
                    aria-invalid={!!(touched.name && errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {touched.name && errors.name && (
                    <p id="name-error" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-body text-text-primary text-[13px] font-medium mb-2">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    placeholder="you@example.com"
                    className={inputClasses('email')}
                    aria-invalid={!!(touched.email && errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {touched.email && errors.email && (
                    <p id="email-error" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-phone" className="block font-body text-text-primary text-[13px] font-medium mb-2">
                    Phone <span className="text-text-muted text-[11px]">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    placeholder="+27 65 242 1927"
                    className={inputClasses('phone')}
                    aria-invalid={!!(touched.phone && errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {touched.phone && errors.phone && (
                    <p id="phone-error" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block font-body text-text-primary text-[13px] font-medium mb-2">
                    Subject <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    onBlur={() => handleBlur('subject')}
                    placeholder="What's this about?"
                    className={inputClasses('subject')}
                    aria-invalid={!!(touched.subject && errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {touched.subject && errors.subject && (
                    <p id="subject-error" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-body text-text-primary text-[13px] font-medium mb-2">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  placeholder="Tell us how we can help..."
                  rows={5}
                  className={`${inputClasses('message')} resize-none`}
                  aria-invalid={!!(touched.message && errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {touched.message && errors.message && (
                  <p id="message-error" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto bg-brand-cta text-text-onDark rounded-full px-8 py-3.5 font-body font-medium text-[13.5px] tracking-[0.03em] shadow-soft hover:shadow-medium hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-brand-cta focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                      <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" className="opacity-75" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info Sidebar */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easingEntrance }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Address */}
            <div className="bg-surface-card rounded-[24px] p-6 border border-accent-dividerLine/15 shadow-soft">
              <h3 className="font-display font-semibold text-text-primary text-[18px] mb-4">Visit Us</h3>
              <address className="not-italic font-body text-text-secondary text-[13.5px] leading-relaxed space-y-3">
                <p>{CAFE_INFO.address}</p>
                <a
                  href={`tel:${CAFE_INFO.phoneRaw}`}
                  className="flex items-center gap-2 text-brand-coffeeBrown hover:text-brand-terracotta transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta rounded"
                  aria-label="Call Flavored café"
                >
                  <svg className="w-4 h-4 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {CAFE_INFO.phone}
                </a>
                <a
                  href={`https://wa.me/${CAFE_INFO.phoneRaw.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-brand-coffeeBrown hover:text-brand-terracotta transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta rounded"
                  aria-label="WhatsApp Flavored café"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
                <a
                  href={`mailto:${CAFE_INFO.email}`}
                  className="flex items-center gap-2 text-brand-coffeeBrown hover:text-brand-terracotta transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta rounded"
                >
                  <svg className="w-4 h-4 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  {CAFE_INFO.email}
                </a>
              </address>
            </div>

            {/* Hours */}
            <div className="bg-surface-card rounded-[24px] p-6 border border-accent-dividerLine/15 shadow-soft">
              <h3 className="font-display font-semibold text-text-primary text-[18px] mb-4">Opening Hours</h3>
              <div className="font-body text-text-secondary text-[13.5px] leading-relaxed space-y-2">
                <div className="flex justify-between">
                  <span className="text-text-primary font-medium">Mon – Fri</span>
                  <span>7:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-primary font-medium">Sat – Sun</span>
                  <span>8:00 AM – 7:00 PM</span>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-[24px] overflow-hidden shadow-soft border border-accent-dividerLine/15 h-[240px]">
              <iframe
                title="Flavored café location — Birch Acres, Tembisa, Johannesburg"
                src={CAFE_INFO.mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default ContactPage;
