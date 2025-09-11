'use client';

import { useState } from 'react';

type QueryType = 'general' | 'support' | '';

export default function ContactForm() {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [queryType, setQueryType] = useState<QueryType>('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!firstname.trim()) newErrors.firstname = 'This field is required';
    if (!lastname.trim()) newErrors.lastname = 'This field is required';

    if (!email.trim()) {
      newErrors.email = 'This field is required';
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!queryType) newErrors.queryType = 'Please select a query type';

    if (!message.trim()) newErrors.message = 'This field is required';

    if (!consent)
      newErrors.consent = 'To submit this form, please consent to being contacted';

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setSuccess(false);

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setSuccess(true);
      setFirstname('');
      setLastname('');
      setEmail('');
      setQueryType('');
      setMessage('');
      setConsent(false);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-emerald-50 flex items-center justify-center py-16 px-4">
        {/* Success banner */}
        {success && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-xl rounded-xl bg-emerald-900 text-emerald-50 shadow-lg"
        >
          <div className="flex items-start gap-3 px-5 py-3">
            <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-emerald-400">
              ✓
            </span>
            <div className="text-sm">
              <p className="font-semibold">Message Sent!</p>
              <p className="opacity-90">
                Thanks for completing the form. We&apos;ll be in touch soon!
              </p>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl rounded-2xl bg-white border border-gray-200 shadow-sm p-6 sm:p-8"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Contact Us</h1>

        {/* Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            label="First Name"
            required
            error={errors.firstname}
          >
            <input
              type="text"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
              className={`h-10 w-full rounded-lg border px-3 text-gray-900 outline-none 
                ${errors.firstname
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-emerald-600 focus:border-emerald-600'
                }`}
            />
          </Field>

          <Field
            label="Last Name"
            required
            error={errors.lastname}
          >
            <input
              type="text"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
              className={`h-10 w-full rounded-lg border px-3 text-gray-900 outline-none 
                ${errors.lastname
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-emerald-600 focus:border-emerald-600'
                }`}
            />
          </Field>
        </div>

        {/* Email */}
        <div className="mt-4">
        <Field label="Email Address" required error={errors.email}>
            <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => {
                if (!email.trim()) {
                setErrors((prev) => ({ ...prev, email: 'This field is required' }));
                } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
                setErrors((prev) => ({
                    ...prev,
                    email: 'Please enter a valid email address',
                }));
                } else {
                setErrors((prev) => {
                    const { email: _, ...rest } = prev;
                    return rest;
                });
                }
            }}
            className={`h-10 w-full rounded-lg border px-3 text-gray-900 outline-none 
                ${errors.email
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-emerald-600 focus:border-emerald-600'
                }`}
                placeholder="email@example.com"
            />
        </Field>
        </div>


        {/* Query Type */}
        <div className="mt-4">
          <Label text="Query Type" required />
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <RadioCard
              name="queryType"
              value="general"
              checked={queryType === 'general'}
              onChange={() => setQueryType('general')}
              label="General Enquiry"
            />
            <RadioCard
              name="queryType"
              value="support"
              checked={queryType === 'support'}
              onChange={() => setQueryType('support')}
              label="Support Request"
            />
          </div>
          {errors.queryType && (
            <p className="mt-1 text-sm text-red-600">{errors.queryType}</p>
          )}
        </div>

        {/* Message */}
        <div className="mt-4">
          <Field label="Message" required error={errors.message}>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className={`w-full rounded-lg border px-3 py-2 text-gray-900 outline-none 
                ${errors.message
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-emerald-600 focus:border-emerald-600'
                }`}
              placeholder="Enter your message"
            />
          </Field>
        </div>

        {/* Consent */}
        <label className="mt-4 flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className={`mt-1 h-4 w-4 rounded border-gray-300
              ${errors.consent
                ? 'text-red-600 focus:ring-red-500'
                : 'text-emerald-700 focus:ring-emerald-600'
              }`}
          />
          <span className="text-sm text-gray-800">
            I consent to being contacted by the team{' '}
            <span className="text-emerald-700">*</span>
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-sm text-red-600">{errors.consent}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full h-11 rounded-lg bg-emerald-800 text-white font-medium hover:bg-emerald-700 disabled:opacity-60"
        >
          {loading ? 'Sending…' : 'Submit'}
        </button>
      </form>
    </main>
  );
}

/* ---------- functions ---------- */
function Label({ text, required = false }: { text: string; required?: boolean }) {
  return (
    <label className="text-sm font-medium text-gray-700">
      {text} {required && <span className="text-emerald-700">*</span>}
    </label>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <Label text={label} required={required} />
      {children}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

function RadioCard({
  name,
  value,
  checked,
  onChange,
  label,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="block cursor-pointer">
      <div
        className="flex items-center gap-3 rounded-lg border px-4 py-2.5 transition
                   border-gray-300 bg-white
                   has-[input:checked]:border-emerald-600 has-[input:checked]:bg-emerald-50"
      >
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          className="h-5 w-5 shrink-0 rounded-full border-gray-400 accent-emerald-600 focus:ring-emerald-600"
        />
        <span className="text-sm text-gray-900">{label}</span>
      </div>
    </label>
  );
}