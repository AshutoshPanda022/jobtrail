import type { ApplicationInput } from '../types';

export type FormErrors = Partial<Record<keyof ApplicationInput, string>>;

export function validateApplication(input: ApplicationInput): FormErrors {
  const errors: FormErrors = {};
  if (!input.company.trim()) errors.company = 'Company is required';
  if (!input.role.trim()) errors.role = 'Role is required';
  if (input.link && !/^https?:\/\/\S+$/i.test(input.link.trim())) {
    errors.link = 'Link must start with http:// or https://';
  }
  if (input.status !== 'wishlist' && !input.appliedOn) {
    errors.appliedOn = 'Add the date you applied';
  }
  return errors;
}
