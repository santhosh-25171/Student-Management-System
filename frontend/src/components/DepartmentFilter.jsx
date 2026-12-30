import { countByDepartment } from '../utils/students.js';

export default function DepartmentFilter({ students, value, onChange }) {
  return (
    <select
      className="form-select"
      aria-label="Filter by department"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">All departments</option>
      {countByDepartment(students).map(({ key }) => (
        <option key={key} value={key}>
          {key}
        </option>
      ))}
    </select>
  );
}
