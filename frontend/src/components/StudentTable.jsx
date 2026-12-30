import { Link, useLocation } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { departmentName, yearLabel } from '../utils/students.js';

/** Student list. The Actions column appears only when onDelete is given. */
export default function StudentTable({ students, onDelete }) {
  const { settings } = useApp();
  // Lets the Back button return to the same filters and page.
  const linkState = { listSearch: useLocation().search };

  return (
    <table className={`table student-table ${settings.compactTable ? 'table-sm' : ''}`}>
      <thead>
        <tr>
          <th scope="col">Register number</th>
          <th scope="col">Student name</th>
          <th scope="col">Email</th>
          <th scope="col">Department</th>
          <th scope="col">Year</th>
          <th scope="col">Phone number</th>
          {onDelete && <th scope="col">Actions</th>}
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td data-label="Register number">
              <span className="register-number">{student.registerNumber}</span>
            </td>
            <td data-label="Student name">
              <Link to={`/students/${student.id}`} state={linkState}>
                {student.name}
              </Link>
            </td>
            <td data-label="Email">{student.email}</td>
            <td data-label="Department">
              <span title={departmentName(student.department)}>{student.department}</span>
            </td>
            <td data-label="Year">{yearLabel(student.year)}</td>
            <td data-label="Phone number">{student.phone}</td>
            {onDelete && (
              <td data-label="Actions">
                <div className="row-actions">
                  <Link
                    to={`/students/${student.id}`}
                    state={linkState}
                    className="icon-btn"
                    title="View"
                    aria-label={`View ${student.name}`}
                  >
                    <Eye />
                  </Link>
                  <Link
                    to={`/students/${student.id}/edit`}
                    state={linkState}
                    className="icon-btn"
                    title="Edit"
                    aria-label={`Edit ${student.name}`}
                  >
                    <Pencil />
                  </Link>
                  <button
                    type="button"
                    className="icon-btn icon-btn-danger"
                    title="Delete"
                    aria-label={`Delete ${student.name}`}
                    onClick={() => onDelete(student)}
                  >
                    <Trash2 />
                  </button>
                </div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
