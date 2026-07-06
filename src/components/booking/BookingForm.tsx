import React, { useState } from 'react';

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  partySize: string;
  specialRequests: string;
}

interface BookingFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  partySize?: string;
}

interface BookingFormProps {
  onSubmit: (data: BookingFormData) => void;
  submitting: boolean;
}

export const BookingForm: React.FC<BookingFormProps> = ({ onSubmit, submitting }) => {
  const [form, setForm] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    partySize: '2',
    specialRequests: '',
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validate = (data: BookingFormData): BookingFormErrors => {
    const errs: BookingFormErrors = {};
    if (!data.name.trim()) errs.name = 'Name is required';
    if (!data.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Please enter a valid email';
    if (!data.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^[+\d\s()-]{7,20}$/.test(data.phone)) errs.phone = 'Please enter a valid phone number';
    if (!data.partySize || parseInt(data.partySize) < 1) errs.partySize = 'Party size must be at least 1';
    if (parseInt(data.partySize) > 20) errs.partySize = 'For parties larger than 20, please call us directly';
    return errs;
  };

  const handleBlur = (field: keyof BookingFormData) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(form));
  };

  const handleChange = (field: keyof BookingFormData, value: string) => {
    const newForm = { ...form, [field]: value };
    setForm(newForm);
    if (touched[field]) setErrors(validate(newForm));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, partySize: true });
    if (Object.keys(errs).length > 0) return;
    onSubmit(form);
  };

  const inputClasses = (field: keyof BookingFormData) =>
    `w-full bg-white border ${
      touched[field] && errors[field as keyof BookingFormErrors]
        ? 'border-red-400 focus:ring-red-400/30'
        : 'border-accent-dividerLine/30 focus:ring-brand-coffeeBrown/20'
    } rounded-2xl px-5 py-3.5 font-body text-[14px] text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:border-brand-coffeeBrown transition-all duration-200`;

  return (
    <div className="bg-surface-card rounded-[24px] p-6 border border-accent-dividerLine/15 shadow-soft">
      <h3 className="font-display font-semibold text-text-primary text-[18px] mb-5">Your Details</h3>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="booking-name" className="block font-body text-text-primary text-[13px] font-medium mb-2">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            id="booking-name"
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            placeholder="Your full name"
            className={inputClasses('name')}
            aria-invalid={!!(touched.name && errors.name)}
            aria-describedby={errors.name ? 'bk-name-err' : undefined}
          />
          {touched.name && errors.name && (
            <p id="bk-name-err" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.name}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="booking-email" className="block font-body text-text-primary text-[13px] font-medium mb-2">
              Email <span className="text-red-400">*</span>
            </label>
            <input
              id="booking-email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              placeholder="you@example.com"
              className={inputClasses('email')}
              aria-invalid={!!(touched.email && errors.email)}
              aria-describedby={errors.email ? 'bk-email-err' : undefined}
            />
            {touched.email && errors.email && (
              <p id="bk-email-err" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="booking-phone" className="block font-body text-text-primary text-[13px] font-medium mb-2">
              Phone <span className="text-red-400">*</span>
            </label>
            <input
              id="booking-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              placeholder="+27 65 242 1927"
              className={inputClasses('phone')}
              aria-invalid={!!(touched.phone && errors.phone)}
              aria-describedby={errors.phone ? 'bk-phone-err' : undefined}
            />
            {touched.phone && errors.phone && (
              <p id="bk-phone-err" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.phone}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="booking-party" className="block font-body text-text-primary text-[13px] font-medium mb-2">
            Party Size <span className="text-red-400">*</span>
          </label>
          <input
            id="booking-party"
            type="number"
            min="1"
            max="20"
            value={form.partySize}
            onChange={(e) => handleChange('partySize', e.target.value)}
            onBlur={() => handleBlur('partySize')}
            className={inputClasses('partySize')}
            aria-invalid={!!(touched.partySize && errors.partySize)}
            aria-describedby={errors.partySize ? 'bk-party-err' : undefined}
          />
          {touched.partySize && errors.partySize && (
            <p id="bk-party-err" className="mt-1.5 font-body text-red-500 text-[12px]" role="alert">{errors.partySize}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-requests" className="block font-body text-text-primary text-[13px] font-medium mb-2">
            Special Requests <span className="text-text-muted text-[11px]">(optional)</span>
          </label>
          <textarea
            id="booking-requests"
            value={form.specialRequests}
            onChange={(e) => handleChange('specialRequests', e.target.value)}
            placeholder="Any dietary requirements, celebrations, or preferences..."
            rows={3}
            className={`${inputClasses('specialRequests')} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-brand-cta text-text-onDark rounded-full px-8 py-3.5 font-body font-medium text-[14px] tracking-[0.03em] shadow-soft hover:shadow-medium hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-brand-cta focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta flex items-center justify-center gap-2 mt-2"
        >
          {submitting ? (
            <>
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" className="opacity-75" />
              </svg>
              Confirming...
            </>
          ) : (
            'Confirm Booking'
          )}
        </button>
      </form>
    </div>
  );
};
