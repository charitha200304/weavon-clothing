export const occasions = [
  'Party or evening',
  'Birthday',
  'Wedding guest',
  'Everyday frock',
  'Something else',
] as const;

export type Occasion = (typeof occasions)[number];

export type ContactValues = {
  name: string;
  phone: string;
  email: string;
  occasion: string;
  message: string;
};

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  phoneMax: 30,
  emailMax: 120,
  messageMin: 10,
  messageMax: 2000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[+\d\s\-()]+$/;

export function validateContactField(field: ContactField, raw: string): string | undefined {
  const value = raw.trim();

  switch (field) {
    case 'name': {
      if (!value) return 'Please enter your name.';
      if (value.length < CONTACT_LIMITS.nameMin) return 'Name must be at least 2 characters.';
      if (value.length > CONTACT_LIMITS.nameMax) return 'Name must be 80 characters or fewer.';
      return undefined;
    }

    case 'phone': {
      if (!value) return 'Please enter your phone or WhatsApp number.';
      if (value.length > CONTACT_LIMITS.phoneMax || !PHONE_CHARS_RE.test(value)) {
        return 'Enter a valid phone or WhatsApp number (e.g. +94 77 123 4567).';
      }
      const digits = value.replace(/\D/g, '').length;
      if (digits < 7 || digits > 15) {
        return 'Phone number should contain 7 to 15 digits.';
      }
      return undefined;
    }

    case 'email': {
      if (!value) return 'Please enter your email address.';
      if (value.length > CONTACT_LIMITS.emailMax || !EMAIL_RE.test(value)) {
        return 'Please enter a valid email address.';
      }
      return undefined;
    }

    case 'occasion': {
      if (!occasions.includes(value as Occasion)) {
        return 'Please choose an occasion.';
      }
      return undefined;
    }

    case 'message': {
      if (!value) return 'Please tell us a little about your outfit idea.';
      if (value.length < CONTACT_LIMITS.messageMin) {
        return `Please share at least ${CONTACT_LIMITS.messageMin} characters about your idea.`;
      }
      if (value.length > CONTACT_LIMITS.messageMax) {
        return `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`;
      }
      return undefined;
    }
  }
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(values) as ContactField[]).forEach((field) => {
    const err = validateContactField(field, values[field]);
    if (err) errors[field] = err;
  });
  return errors;
}
