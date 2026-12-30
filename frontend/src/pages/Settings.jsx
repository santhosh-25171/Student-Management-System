import { useState } from 'react';
import FormField from '../components/FormField.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { DEFAULT_SETTINGS, useApp } from '../context/AppContext.jsx';
import { EMAIL_PATTERN } from '../utils/constants.js';

const ROW_OPTIONS = [5, 10, 25, 50].map((value) => ({ value, label: `${value} rows` }));

export default function Settings() {
  const { settings, saveSettings, notify } = useApp();
  const [values, setValues] = useState(settings);
  const [errors, setErrors] = useState({});

  function handleChange({ target }) {
    const value = target.type === 'checkbox' ? target.checked : target.value;
    setValues({ ...values, [target.name]: value });
    setErrors({ ...errors, [target.name]: undefined });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const email = values.profileEmail.trim();
    const found = {};
    if (!values.profileName.trim()) found.profileName = 'Enter a name';
    if (email && !EMAIL_PATTERN.test(email)) found.profileEmail = 'Enter a valid email';
    setErrors(found);
    if (Object.keys(found).length) return;

    const saved = saveSettings({
      profileName: values.profileName.trim(),
      profileEmail: email,
      profileRole: values.profileRole.trim(),
      rowsPerPage: Number(values.rowsPerPage),
      compactTable: values.compactTable,
    });
    if (saved) notify('Settings saved');
  }

  function handleRestore() {
    setValues(DEFAULT_SETTINGS);
    setErrors({});
    if (saveSettings(DEFAULT_SETTINGS)) notify('Default settings restored');
  }

  const fieldProps = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange });

  return (
    <>
      <PageHeader title="Settings" description="Saved in this browser only, until the backend supports accounts" />
      <form className="panel form-panel" noValidate onSubmit={handleSubmit}>
        <h2>Profile</h2>
        <div className="form-grid">
          <FormField label="Name" maxLength={60} autoComplete="name" {...fieldProps('profileName')} />
          <FormField label="Role" maxLength={60} {...fieldProps('profileRole')} />
          <FormField label="Email (optional)" type="email" autoComplete="email" {...fieldProps('profileEmail')} />
        </div>

        <h2>Student list</h2>
        <div className="form-grid">
          <FormField label="Students per page" options={ROW_OPTIONS} {...fieldProps('rowsPerPage')} />
        </div>
        <div className="form-check form-switch mt-3">
          <input
            id="compactTable"
            name="compactTable"
            type="checkbox"
            role="switch"
            className="form-check-input"
            checked={values.compactTable}
            onChange={handleChange}
          />
          <label htmlFor="compactTable" className="form-check-label">
            Compact table rows
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save settings
          </button>
          <button type="button" className="btn btn-outline-secondary" onClick={handleRestore}>
            Restore defaults
          </button>
        </div>
      </form>
    </>
  );
}
