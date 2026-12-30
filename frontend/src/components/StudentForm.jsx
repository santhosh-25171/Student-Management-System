import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { DEPARTMENTS, YEARS } from '../utils/constants.js';
import { validateStudent } from '../utils/students.js';
import FormField from './FormField.jsx';

const FIELDS = ['registerNumber', 'name', 'email', 'department', 'year', 'phone'];

const withPlaceholder = (label, options) => [{ value: '', label }, ...options];

/** Used by the Add and Edit pages. onSubmit receives the cleaned student and returns a promise. */
export default function StudentForm({ student = {}, submitLabel, onSubmit }) {
  const { notify } = useApp();
  const initialValues = Object.fromEntries(
    FIELDS.map((field) => [field, String(student[field] ?? '')]),
  );
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // Keeps a saved department selectable even if it is not in the fixed list.
  const departments = DEPARTMENTS.map(({ code, name }) => ({ value: code, label: `${name} (${code})` }));
  if (student.department && !DEPARTMENTS.some(({ code }) => code === student.department))
    departments.push({ value: student.department, label: student.department });

  function handleChange({ target }) {
    setValues({ ...values, [target.name]: target.value });
    setErrors({ ...errors, [target.name]: undefined });
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateStudent(values);
    setErrors(found);
    const firstInvalid = FIELDS.find((field) => found[field]);
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      notify('Please correct the highlighted fields', 'error');
      return;
    }

    setSaving(true);
    try {
      const cleaned = Object.fromEntries(FIELDS.map((field) => [field, values[field].trim()]));
      await onSubmit({ ...cleaned, year: Number(cleaned.year) });
    } catch (error) {
      notify(error.message, 'error');
      setSaving(false);
    }
  }

  const fieldProps = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
    required: true,
  });

  return (
    <form className="panel form-panel" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="Register number" maxLength={20} autoComplete="off" {...fieldProps('registerNumber')} />
        <FormField label="Student name" maxLength={100} autoComplete="off" {...fieldProps('name')} />
        <FormField label="Email" type="email" autoComplete="off" {...fieldProps('email')} />
        <FormField label="Phone number" type="tel" inputMode="numeric" maxLength={10} autoComplete="off" {...fieldProps('phone')} />
        <FormField label="Department" options={withPlaceholder('Select department', departments)} {...fieldProps('department')} />
        <FormField label="Year" options={withPlaceholder('Select year', YEARS)} {...fieldProps('year')} />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </button>
        <button type="button" className="btn btn-outline-secondary" disabled={saving} onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  );
}
