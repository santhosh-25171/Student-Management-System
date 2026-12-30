import { YEARS } from '../utils/constants.js';

export default function YearFilter({ value, onChange }) {
  return (
    <select
      className="form-select"
      aria-label="Filter by year"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">All years</option>
      {YEARS.map((year) => (
        <option key={year.value} value={year.value}>
          {year.label}
        </option>
      ))}
    </select>
  );
}
