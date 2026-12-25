import { CheckCircle2 } from 'lucide-react';

// Small form primitives shared by the Register, Challenge, Sponsors and Contact pages.

export function Field({ label, name, error, required, type = 'text', ...rest }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="req">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={`input ${error ? 'error' : ''}`}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export function SelectField({ label, name, error, required, options, placeholder, ...rest }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="req">*</span>}
      </label>
      <select
        id={name}
        name={name}
        className={`input ${error ? 'error' : ''}`}
        aria-invalid={Boolean(error)}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => {
          const value = typeof opt === 'string' ? opt : opt.value;
          const text = typeof opt === 'string' ? opt : opt.label;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export function TextAreaField({ label, name, error, required, ...rest }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="req">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        className={`input ${error ? 'error' : ''}`}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export function FormSuccess({ title, message, onReset, resetLabel = 'Submit another response' }) {
  return (
    <div className="form-success" role="status">
      <div className="form-success-icon">
        <CheckCircle2 size={38} />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
      {onReset && (
        <button type="button" className="btn btn-outline btn-sm" onClick={onReset}>
          {resetLabel}
        </button>
      )}
    </div>
  );
}

// Saves a form submission in the browser so nothing is lost on reload.
// Connect a backend or form service later to send these to your team.
export function saveSubmission(key, data) {
  try {
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push({ ...data, submittedAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing));
  } catch {
    // Storage can be full or blocked; the success screen still works.
  }
}

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
export const isValidPhone = (value) => /^[+]?[\d\s-]{10,15}$/.test(value.trim());
