import { CheckCircle2, Copy, Github, Linkedin, MapPin, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { portfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  linkedinUrl: string;
  githubUrl: string;
  onOpenCustomize: () => void;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const initialValues: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function ContactSection({
  linkedinUrl,
  githubUrl,
  onOpenCustomize,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = data.phone.replace(/\D/g, '');
    if (!data.phone.trim() || digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7 to 15 digits).';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a clear subject.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmittedData(values);
    setValues(initialValues);
    setErrors({});
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const text = `Name: ${submittedData.fullName}\nEmail: ${submittedData.email}\nPhone: ${submittedData.phone}\nSubject: ${submittedData.subject}\nMessage:\n${submittedData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/40 dark:bg-[#0B1730] dark:text-white dark:placeholder:text-slate-500';

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details & Social Profiles */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
              Contact
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Open for internships and collaboration
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Recruiters, hiring managers, and industry mentors can reach out directly using this form for internship opportunities or project collaborations.
            </p>

            <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-[#1E3561] dark:bg-[#0F1F3D]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Academic Campus
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    {portfolioData.profile.college}, {portfolioData.profile.location}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 dark:border-[#1E3561]">
                <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Professional Profiles
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {linkedinUrl ? (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenCustomize}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>Add LinkedIn URL</span>
                    </button>
                  )}

                  {githubUrl ? (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenCustomize}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Add GitHub URL</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#1E3561] dark:bg-[#0F1F3D]">
              {submittedData ? (
                <div className="space-y-4 py-4">
                  <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      Message Ready &amp; Validated
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Thank you, <span className="font-semibold text-slate-900 dark:text-white">{submittedData.fullName}</span>. Your internship or contact inquiry has been recorded in this session. You can copy the formatted message summary below or send another inquiry.
                  </p>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-slate-300">
                    <p><span className="font-semibold">Subject:</span> {submittedData.subject}</p>
                    <p className="mt-1"><span className="font-semibold">Email:</span> {submittedData.email} · <span className="font-semibold">Phone:</span> {submittedData.phone}</p>
                    <p className="mt-2 whitespace-pre-wrap">{submittedData.message}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-slate-200 dark:hover:border-sky-400"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copied ? 'Copied Summary' : 'Copy Message Summary'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[42px] items-center rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-800 dark:bg-sky-400 dark:text-[#071124] dark:hover:bg-sky-300"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="Enter your full name"
                        className={`${inputBase} ${
                          errors.fullName
                            ? 'border-rose-500 dark:border-rose-400'
                            : 'border-slate-300 focus:border-sky-600 dark:border-[#1E3561] dark:focus:border-sky-400'
                        }`}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@company.com"
                        className={`${inputBase} ${
                          errors.email
                            ? 'border-rose-500 dark:border-rose-400'
                            : 'border-slate-300 focus:border-sky-600 dark:border-[#1E3561] dark:focus:border-sky-400'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+91 98765 43210"
                        className={`${inputBase} ${
                          errors.phone
                            ? 'border-rose-500 dark:border-rose-400'
                            : 'border-slate-300 focus:border-sky-600 dark:border-[#1E3561] dark:focus:border-sky-400'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={values.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        placeholder="Internship Opportunity / Inquiry"
                        className={`${inputBase} ${
                          errors.subject
                            ? 'border-rose-500 dark:border-rose-400'
                            : 'border-slate-300 focus:border-sky-600 dark:border-[#1E3561] dark:focus:border-sky-400'
                        }`}
                      />
                      {errors.subject && (
                        <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Share details about the internship role, timeline, or collaboration..."
                      className={`${inputBase} resize-y ${
                        errors.message
                          ? 'border-rose-500 dark:border-rose-400'
                          : 'border-slate-300 focus:border-sky-600 dark:border-[#1E3561] dark:focus:border-sky-400'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 sm:w-auto dark:bg-sky-400 dark:text-[#071124] dark:hover:bg-sky-300"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
