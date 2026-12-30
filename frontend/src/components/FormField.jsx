/** Label, input (or select, when options are given) and error message for one form field. */
export default function FormField({ label, name, error, options, ...inputProps }) {
  const Control = options ? 'select' : 'input';
  return (
    <div>
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <Control
        id={name}
        name={name}
        className={`${options ? 'form-select' : 'form-control'} ${error ? 'is-invalid' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...inputProps}
      >
        {options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Control>
      {error && (
        <div id={`${name}-error`} className="invalid-feedback">
          {error}
        </div>
      )}
    </div>
  );
}
