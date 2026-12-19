import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {AlertCircle, CheckCircle2, Info} from 'lucide-react';
import {CLINIC_INFO, SERVICES} from '../data/clinicContent';

export interface ConsultationFormValues {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  preferredContactMethod: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof ConsultationFormValues, string>>;

interface SubmittedRequestSummary extends ConsultationFormValues {
  referenceId: string;
  submittedAt: string;
}

interface ConsultationFormProps {
  initialServiceId?: string;
}

const CONTACT_METHODS = ['Phone call', 'WhatsApp', 'Email', 'SMS'];

const PREFERRED_TIMES = [
  'Morning (e.g. 9:00 AM – 12:00 PM)',
  'Early afternoon (e.g. 12:00 PM – 3:00 PM)',
  'Late afternoon (e.g. 3:00 PM – 5:00 PM)',
  'Any available time',
];

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * -----------------------------------------------------------------------------
 * INTEGRATION POINT: Connect a real backend, email API, or clinic booking system
 * -----------------------------------------------------------------------------
 * Replace the body of `submitConsultationRequest` with a POST request to your
 * server endpoint (e.g. `/api/consultations`), form service (Formspree, etc.),
 * or clinic appointment management software.
 */
async function submitConsultationRequest(
  payload: ConsultationFormValues,
): Promise<{referenceId: string; submittedAt: string}> {
  // Front-end prototype simulation — no data is sent to a server or stored remotely.
  await new Promise((resolve) => setTimeout(resolve, 450));

  const randomDigits = String(Math.floor(1000 + Math.random() * 9000));
  return {
    referenceId: `NEC-REQ-${randomDigits}`,
    submittedAt: new Date().toLocaleString('en-NG', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
  };
}

export function ConsultationForm({initialServiceId}: ConsultationFormProps) {
  const serviceOptions = useMemo(
    () => [
      ...SERVICES.map((service) => ({value: service.id, label: service.title})),
      {value: 'general-inquiry', label: 'General eye care inquiry'},
    ],
    [],
  );

  const defaultService =
    serviceOptions.find((option) => option.value === initialServiceId)?.label ?? '';

  const [values, setValues] = useState<ConsultationFormValues>({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    preferredTime: '',
    service: defaultService,
    preferredContactMethod: 'Phone call',
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedRequestSummary | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  useEffect(() => {
    if (!initialServiceId) return;
    const match = serviceOptions.find((option) => option.value === initialServiceId);
    if (match) {
      setValues((prev) => ({...prev, service: match.label}));
      setErrors((prev) => ({...prev, service: undefined}));
    }
  }, [initialServiceId, serviceOptions]);

  const minDate = useMemo(() => getTodayIso(), []);

  function validate(current: ConsultationFormValues): FormErrors {
    const next: FormErrors = {};

    if (!current.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    } else if (current.fullName.trim().length < 2) {
      next.fullName = 'Please enter at least 2 characters for your name.';
    }

    const rawPhone = current.phone.replace(/[\s\-()]/g, '');
    if (!current.phone.trim()) {
      next.phone = 'Please enter a phone number so our team can reach you.';
    } else if (!/^\+?\d{7,15}$/.test(rawPhone)) {
      next.phone = 'Enter a valid phone number (for example, 0803 000 0000 or +234 803 000 0000).';
    }

    if (current.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      next.email = 'Please enter a valid email address, or leave this field blank.';
    } else if (current.preferredContactMethod === 'Email' && !current.email.trim()) {
      next.email = 'Please provide an email address since Email is your preferred contact method.';
    }

    if (!current.preferredDate) {
      next.preferredDate = 'Please select a preferred date for your visit.';
    } else if (current.preferredDate < minDate) {
      next.preferredDate = 'Please choose today or a future date.';
    }

    if (!current.service) {
      next.service = 'Please choose a service or reason for your visit.';
    }

    if (!current.preferredContactMethod) {
      next.preferredContactMethod = 'Please select how you would like us to contact you.';
    }

    if (!current.consent) {
      next.consent =
        'Please tick the box to allow Noble Eye Clinic to contact you about this request.';
    }

    return next;
  }

  function updateField<K extends keyof ConsultationFormValues>(
    field: K,
    value: ConsultationFormValues[K],
  ) {
    setValues((prev) => {
      const updated = {...prev, [field]: value};
      if (submitAttempted) {
        setErrors(validate(updated));
      } else if (errors[field]) {
        setErrors((prevErrors) => ({...prevErrors, [field]: undefined}));
      }
      return updated;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorKey = Object.keys(validationErrors)[0];
      const fieldEl = document.getElementById(`field-${firstErrorKey}`);
      fieldEl?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const receipt = await submitConsultationRequest(values);
      setSubmitted({
        ...values,
        referenceId: receipt.referenceId,
        submittedAt: receipt.submittedAt,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setSubmitted(null);
    setSubmitAttempted(false);
    setErrors({});
    setValues({
      fullName: '',
      phone: '',
      email: '',
      preferredDate: '',
      preferredTime: '',
      service: '',
      preferredContactMethod: 'Phone call',
      message: '',
      consent: false,
    });
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[#DAE4EC] bg-white p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8F4F8] text-[#0E6B8A]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-medium text-[#0B2538]">
              Request received — pending review
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5F70]">
              Thank you, <span className="font-semibold text-[#0B2538]">{submitted.fullName}</span>.
              Your consultation request has been prepared in this front-end preview.{' '}
              <strong className="font-semibold text-[#0B2538]">
                Please note: your appointment is not confirmed
              </strong>{' '}
              until {CLINIC_INFO.name} staff review your request and contact you to agree on an
              available slot.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 rounded-lg bg-[#F6F9FB] p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#647888]">Demo Reference</dt>
            <dd className="mt-0.5 font-medium text-[#0B2538] tabular-nums">
              {submitted.referenceId}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#647888]">Service Requested</dt>
            <dd className="mt-0.5 font-medium text-[#0B2538]">{submitted.service}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647888]">Preferred Date</dt>
            <dd className="mt-0.5 font-medium text-[#0B2538] tabular-nums">
              {submitted.preferredDate}
              {submitted.preferredTime ? ` · ${submitted.preferredTime}` : ''}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#647888]">Preferred Contact Method</dt>
            <dd className="mt-0.5 font-medium text-[#0B2538]">
              {submitted.preferredContactMethod} ({submitted.phone})
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E5D6B8] bg-[#FBF8F1] p-4 text-xs leading-relaxed text-[#5F4B23]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7128]" aria-hidden="true" />
          <p>
            <strong>Prototype notice:</strong> No backend or booking service is connected yet, so
            this request has not been transmitted to clinic staff. Connect{' '}
            <code className="font-mono text-[11px]">submitConsultationRequest()</code> in{' '}
            <code className="font-mono text-[11px]">src/components/ConsultationForm.tsx</code> to
            your clinic email handler, CRM, or booking system before going live.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] cursor-pointer rounded-lg border border-[#DAE4EC] px-5 py-2.5 text-sm font-medium text-[#0B2538] transition-colors hover:bg-[#F6F9FB]"
          >
            Submit another request
          </button>
          {CLINIC_INFO.phoneHref && (
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0E6B8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A5670]"
            >
              Call the clinic
            </a>
          )}
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form
      id="consultation-form"
      noValidate
      onSubmit={handleSubmit}
      className="rounded-xl border border-[#DAE4EC] bg-white p-6 sm:p-8"
      aria-labelledby="consultation-form-heading"
    >
      <div className="border-b border-[#EEF3F7] pb-5">
        <h2
          id="consultation-form-heading"
          className="font-display text-2xl font-medium text-[#0B2538] sm:text-3xl"
        >
          Request a Consultation
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4A5F70]">
          Share a convenient date and how you would like to be reached. Clinic staff will follow up
          to confirm availability—submitting this form does not automatically confirm an appointment.
        </p>
      </div>

      {/* Prototype Integration Notice */}
      <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-[#F6F9FB] p-3.5 text-xs leading-relaxed text-[#4A5F70]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0E6B8A]" aria-hidden="true" />
        <p>
          <strong>Front-end prototype:</strong> Form validation and confirmation work in your
          browser. Connect a clinic booking service or backend endpoint in{' '}
          <code className="font-mono text-[11px] text-[#0B2538]">ConsultationForm.tsx</code> to
          receive real submissions. Please do not enter sensitive medical history here.
        </p>
      </div>

      {errorCount > 0 && submitAttempted && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E5B8B8] bg-[#FDF5F5] p-4 text-sm text-[#7A2020]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9E2A2A]" aria-hidden="true" />
          <p>
            Please check {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`}{' '}
            below before submitting your request.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="field-fullName"
            className="block text-sm font-medium text-[#0B2538]"
          >
            Full name <span className="text-[#9E2A2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="field-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            placeholder="e.g. Amina Okafor"
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B2538] placeholder:text-[#8699A8] transition-colors ${
              errors.fullName
                ? 'border-[#B84040] focus:border-[#B84040]'
                : 'border-[#C9D6E0] focus:border-[#0E6B8A]'
            }`}
          />
          {errors.fullName && (
            <p id="error-fullName" className="mt-1.5 text-xs font-medium text-[#9E2A2A]">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="field-phone" className="block text-sm font-medium text-[#0B2538]">
            Phone number <span className="text-[#9E2A2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : 'hint-phone'}
            placeholder="e.g. 0803 000 0000"
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B2538] placeholder:text-[#8699A8] transition-colors tabular-nums ${
              errors.phone
                ? 'border-[#B84040] focus:border-[#B84040]'
                : 'border-[#C9D6E0] focus:border-[#0E6B8A]'
            }`}
          />
          {errors.phone ? (
            <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#9E2A2A]">
              {errors.phone}
            </p>
          ) : (
            <p id="hint-phone" className="mt-1 text-xs text-[#647888]">
              Include country code if calling from outside Nigeria.
            </p>
          )}
        </div>

        {/* Email (Optional) */}
        <div>
          <label htmlFor="field-email" className="block text-sm font-medium text-[#0B2538]">
            Email address{' '}
            <span className="font-normal text-[#647888]">
              {values.preferredContactMethod === 'Email' ? '(required for email contact)' : '(optional)'}
            </span>
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="name@example.com"
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B2538] placeholder:text-[#8699A8] transition-colors ${
              errors.email
                ? 'border-[#B84040] focus:border-[#B84040]'
                : 'border-[#C9D6E0] focus:border-[#0E6B8A]'
            }`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 text-xs font-medium text-[#9E2A2A]">
              {errors.email}
            </p>
          )}
        </div>

        {/* Preferred Date */}
        <div>
          <label
            htmlFor="field-preferredDate"
            className="block text-sm font-medium text-[#0B2538]"
          >
            Preferred date <span className="text-[#9E2A2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="field-preferredDate"
            name="preferredDate"
            type="date"
            min={minDate}
            required
            value={values.preferredDate}
            onChange={(e) => updateField('preferredDate', e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? 'error-preferredDate' : undefined}
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B2538] transition-colors tabular-nums ${
              errors.preferredDate
                ? 'border-[#B84040] focus:border-[#B84040]'
                : 'border-[#C9D6E0] focus:border-[#0E6B8A]'
            }`}
          />
          {errors.preferredDate && (
            <p id="error-preferredDate" className="mt-1.5 text-xs font-medium text-[#9E2A2A]">
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* Preferred Time (Optional) */}
        <div>
          <label
            htmlFor="field-preferredTime"
            className="block text-sm font-medium text-[#0B2538]"
          >
            Preferred time <span className="font-normal text-[#647888]">(optional)</span>
          </label>
          <select
            id="field-preferredTime"
            name="preferredTime"
            value={values.preferredTime}
            onChange={(e) => updateField('preferredTime', e.target.value)}
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#C9D6E0] bg-white px-3.5 py-2.5 text-sm text-[#0B2538] transition-colors focus:border-[#0E6B8A]"
          >
            <option value="">No preference</option>
            {PREFERRED_TIMES.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>

        {/* Service / Reason */}
        <div className="sm:col-span-2">
          <label htmlFor="field-service" className="block text-sm font-medium text-[#0B2538]">
            Service or reason for visit <span className="text-[#9E2A2A]" aria-hidden="true">*</span>
          </label>
          <select
            id="field-service"
            name="service"
            required
            value={values.service}
            onChange={(e) => updateField('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'error-service' : undefined}
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B2538] transition-colors ${
              errors.service
                ? 'border-[#B84040] focus:border-[#B84040]'
                : 'border-[#C9D6E0] focus:border-[#0E6B8A]'
            }`}
          >
            <option value="">Select a service or reason...</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.label}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="error-service" className="mt-1.5 text-xs font-medium text-[#9E2A2A]">
              {errors.service}
            </p>
          )}
        </div>

        {/* Preferred Contact Method */}
        <fieldset className="sm:col-span-2">
          <legend className="block text-sm font-medium text-[#0B2538]">
            Preferred contact method <span className="text-[#9E2A2A]" aria-hidden="true">*</span>
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {CONTACT_METHODS.map((method) => {
              const isSelected = values.preferredContactMethod === method;
              return (
                <label
                  key={method}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors ${
                    isSelected
                      ? 'border-[#0E6B8A] bg-[#F0F7FA] text-[#0B2538]'
                      : 'border-[#C9D6E0] bg-white text-[#4A5F70] hover:bg-[#F6F9FB]'
                  }`}
                >
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value={method}
                    checked={isSelected}
                    onChange={(e) => updateField('preferredContactMethod', e.target.value)}
                    className="sr-only"
                  />
                  <span>{method}</span>
                </label>
              );
            })}
          </div>
          {errors.preferredContactMethod && (
            <p className="mt-1.5 text-xs font-medium text-[#9E2A2A]">
              {errors.preferredContactMethod}
            </p>
          )}
        </fieldset>

        {/* Short Message */}
        <div className="sm:col-span-2">
          <label htmlFor="field-message" className="block text-sm font-medium text-[#0B2538]">
            Short message <span className="font-normal text-[#647888]">(optional)</span>
          </label>
          <textarea
            id="field-message"
            name="message"
            rows={4}
            maxLength={500}
            value={values.message}
            onChange={(e) => updateField('message', e.target.value)}
            aria-describedby="hint-message"
            placeholder="Share a brief note about your scheduling preference or question."
            className="mt-1.5 block w-full rounded-lg border border-[#C9D6E0] bg-white px-3.5 py-2.5 text-sm text-[#0B2538] placeholder:text-[#8699A8] transition-colors focus:border-[#0E6B8A]"
          />
          <div id="hint-message" className="mt-1 flex items-center justify-between gap-4 text-xs text-[#647888]">
            <span>Please avoid including sensitive medical history or test results.</span>
            <span className="shrink-0 tabular-nums">{values.message.length}/500</span>
          </div>
        </div>

        {/* Consent Checkbox */}
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#DAE4EC] bg-[#F6F9FB] p-4">
            <input
              id="field-consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => updateField('consent', e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'error-consent' : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#9CB0C0] text-[#0E6B8A] accent-[#0E6B8A]"
            />
            <span className="text-xs leading-relaxed text-[#354A5A]">
              I give permission for {CLINIC_INFO.name} to contact me using the details provided
              regarding this consultation request. I understand that my appointment is not confirmed
              until clinic staff have reviewed and responded to my request.{' '}
              <span className="text-[#9E2A2A]" aria-hidden="true">*</span>
            </span>
          </label>
          {errors.consent && (
            <p id="error-consent" className="mt-1.5 text-xs font-medium text-[#9E2A2A]">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#647888]">
          Fields marked <span className="text-[#9E2A2A]">*</span> are required.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#0E6B8A] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A5670] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {isSubmitting ? 'Sending request...' : 'Submit Consultation Request'}
        </button>
      </div>
    </form>
  );
}
