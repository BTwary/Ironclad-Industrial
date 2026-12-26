import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { products } from '../../data/products';
import {
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
} from '../../lib/validation';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

const initialValues: QuoteFormValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  productInterest: '',
  quantity: '1',
  message: '',
  consent: false,
};

export default function QuoteForm() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState<QuoteFormValues>(initialValues);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submit, setSubmit] = useState<SubmitState>({ status: 'idle' });

  const productFromUrl = searchParams.get('product') ?? '';
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '';

  const productOptions = useMemo(
    () => [
      { value: '', label: 'Select a product or enquiry type' },
      ...products.map((product) => ({
        value: product.slug,
        label: `${product.name} (${product.sku})`,
      })),
      { value: 'general', label: 'General enquiry — not product specific' },
    ],
    []
  );

  useEffect(() => {
    if (
      productFromUrl &&
      products.some((product) => product.slug === productFromUrl)
    ) {
      setValues((current) => ({
        ...current,
        productInterest: productFromUrl,
      }));
    }
  }, [productFromUrl]);

  function updateField<K extends keyof QuoteFormValues>(
    field: K,
    value: QuoteFormValues[K]
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmit({ status: 'idle' });

    const nextErrors = validateQuoteForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmit({
        status: 'error',
        message:
          'Please correct the highlighted fields before submitting the form.',
      });
      return;
    }

    setSubmit({ status: 'submitting' });

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name,
            company: values.company,
            email: values.email,
            phone: values.phone,
            productInterest: values.productInterest,
            quantity: values.quantity,
            message: values.message,
            consent: values.consent,
          }),
        });

        if (!response.ok) {
          throw new Error(`Form service returned ${response.status}`);
        }

        setSubmit({
          status: 'success',
          message:
            'Your enquiry was sent to the demonstration form service. This is a portfolio demo — no real quote was requested.',
        });
        setValues(initialValues);
      } else {
        // Demo mode: no backend configured. Be explicit that nothing was sent.
        setSubmit({
          status: 'success',
          message:
            'Demonstration only — no backend is configured, so this enquiry was NOT sent. In a live deployment, the form would post to a Formspree endpoint or another server.',
        });
        setValues(initialValues);
      }
    } catch (error) {
      const detail =
        error instanceof Error ? error.message : 'Unknown error occurred.';
      setSubmit({
        status: 'error',
        message: `Submission failed: ${detail}. Please try again or contact us by phone.`,
      });
    }
  }

  const isSubmitting = submit.status === 'submitting';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-slate-200 bg-white p-6 sm:p-8"
      aria-describedby="quote-form-status"
    >
      {submit.status === 'success' && (
        <div
          role="status"
          id="quote-form-status"
          className="mb-6 flex gap-3 border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2
            size={18}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>{submit.message}</p>
        </div>
      )}

      {submit.status === 'error' && (
        <div
          role="alert"
          id="quote-form-status"
          className="mb-6 flex gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle
            size={18}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p>{submit.message}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Full name"
          required
          error={errors.name}
          input={
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className="field-input"
              disabled={isSubmitting}
            />
          }
        />

        <Field
          id="company"
          label="Company"
          required
          error={errors.company}
          input={
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              value={values.company}
              onChange={(event) => updateField('company', event.target.value)}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? 'company-error' : undefined}
              className="field-input"
              disabled={isSubmitting}
            />
          }
        />

        <Field
          id="email"
          label="Email"
          required
          error={errors.email}
          input={
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => updateField('email', event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className="field-input"
              disabled={isSubmitting}
            />
          }
        />

        <Field
          id="phone"
          label="Phone (optional)"
          error={errors.phone}
          input={
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className="field-input"
              disabled={isSubmitting}
            />
          }
        />

        <Field
          id="productInterest"
          label="Product or enquiry type"
          required
          error={errors.productInterest}
          className="sm:col-span-2"
          input={
            <select
              id="productInterest"
              name="productInterest"
              value={values.productInterest}
              onChange={(event) =>
                updateField('productInterest', event.target.value)
              }
              aria-invalid={Boolean(errors.productInterest)}
              aria-describedby={
                errors.productInterest ? 'productInterest-error' : undefined
              }
              className="field-input"
              disabled={isSubmitting}
            >
              {productOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          }
        />

        <Field
          id="quantity"
          label="Estimated quantity"
          required
          error={errors.quantity}
          input={
            <input
              id="quantity"
              name="quantity"
              type="number"
              min="1"
              step="1"
              value={values.quantity}
              onChange={(event) => updateField('quantity', event.target.value)}
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={
                errors.quantity ? 'quantity-error' : undefined
              }
              className="field-input"
              disabled={isSubmitting}
            />
          }
        />
      </div>

      <div className="mt-5">
        <Field
          id="message"
          label="Application details"
          required
          error={errors.message}
          input={
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(event) => updateField('message', event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className="field-input"
              placeholder="Describe the vessel, dock, lifting operation, rope length, working load reference or any constraints that matter."
              disabled={isSubmitting}
            />
          }
        />
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(event) => updateField('consent', event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 h-4 w-4 border-slate-300"
            disabled={isSubmitting}
          />
          <span>
            I understand this is a portfolio demonstration form and that no
            real quote will be issued.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1 text-xs text-red-600">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? (
            'Submitting…'
          ) : (
            <>
              Submit enquiry <Send size={15} aria-hidden="true" />
            </>
          )}
        </button>

        <p className="text-xs text-slate-500">
          {endpoint
            ? 'Connected to demonstration form endpoint.'
            : 'Demo mode — no backend configured. Submission will be acknowledged but not delivered.'}
        </p>
      </div>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  input: React.ReactNode;
}

function Field({
  id,
  label,
  required,
  error,
  className,
  input,
}: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="ml-1 text-safety">*</span>}
      </label>
      {input}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}