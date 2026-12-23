import { useEffect, useRef, useState, type FormEvent } from 'react';
import { STATUSES, STATUS_LABELS, type Application, type ApplicationInput } from '../types';
import { validateApplication, type FormErrors } from '../utils/validate';

interface Props {
  initial?: Application;
  onSave: (input: ApplicationInput) => void;
  onCancel: () => void;
}

const EMPTY: ApplicationInput = {
  company: '',
  role: '',
  location: '',
  status: 'wishlist',
  appliedOn: '',
  link: '',
  notes: '',
};

/** A controlled form: every input's value lives in React state. */
export default function ApplicationForm({ initial, onSave, onCancel }: Props) {
  const [values, setValues] = useState<ApplicationInput>(() =>
    initial ? { ...EMPTY, ...initial } : EMPTY,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const firstField = useRef<HTMLInputElement>(null);

  // Focus the first field when the modal opens, and close it on Escape.
  useEffect(() => {
    firstField.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  function set<K extends keyof ApplicationInput>(key: K, value: ApplicationInput[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateApplication(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSave({ ...values, company: values.company.trim(), role: values.role.trim() });
    }
  }

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="form-title">{initial ? 'Edit application' : 'Add application'}</h2>
        <form onSubmit={handleSubmit} noValidate>
          <label>
            Company *
            <input
              ref={firstField}
              value={values.company}
              onChange={(e) => set('company', e.target.value)}
              aria-invalid={!!errors.company}
            />
            {errors.company && <span className="error">{errors.company}</span>}
          </label>
          <label>
            Role *
            <input
              value={values.role}
              onChange={(e) => set('role', e.target.value)}
              aria-invalid={!!errors.role}
            />
            {errors.role && <span className="error">{errors.role}</span>}
          </label>
          <div className="form-row">
            <label>
              Location
              <input value={values.location} onChange={(e) => set('location', e.target.value)} />
            </label>
            <label>
              Status
              <select
                value={values.status}
                onChange={(e) => set('status', e.target.value as ApplicationInput['status'])}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Applied on
            <input
              type="date"
              value={values.appliedOn}
              onChange={(e) => set('appliedOn', e.target.value)}
              aria-invalid={!!errors.appliedOn}
            />
            {errors.appliedOn && <span className="error">{errors.appliedOn}</span>}
          </label>
          <label>
            Job link
            <input
              type="url"
              placeholder="https://"
              value={values.link}
              onChange={(e) => set('link', e.target.value)}
              aria-invalid={!!errors.link}
            />
            {errors.link && <span className="error">{errors.link}</span>}
          </label>
          <label>
            Notes
            <textarea rows={3} value={values.notes} onChange={(e) => set('notes', e.target.value)} />
          </label>
          <div className="form-actions">
            <button type="button" className="btn" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
