export interface QuoteFormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  productInterest: string;
  quantity: string;
  message: string;
  consent: boolean;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>;

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Enter your full name.';
  }

  if (!values.company.trim()) {
    errors.company = 'Enter your company or organisation.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (values.phone.trim() && !/^[+\d][\d\s().-]{6,}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number, or leave this blank.';
  }

  if (!values.productInterest.trim()) {
    errors.productInterest = 'Select a product or general enquiry.';
  }

  if (!values.quantity.trim()) {
    errors.quantity = 'Enter an estimated quantity.';
  } else if (Number(values.quantity) <= 0) {
    errors.quantity = 'Quantity must be greater than zero.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Describe the application in at least 10 characters.';
  }

  if (!values.consent) {
    errors.consent = 'Confirm that this is a demonstration enquiry.';
  }

  return errors;
}