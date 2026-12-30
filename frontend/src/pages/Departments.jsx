import { Link } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import PageHeader from '../components/PageHeader.jsx';
import useFetch from '../hooks/useFetch.js';
import { getStudents } from '../services/studentService.js';
import { countByDepartment } from '../utils/students.js';

export default function Departments() {
  const { data: students, loading, error, reload } = useFetch(getStudents);

  return (
    <>
      <PageHeader title="Departments" />
      {loading && <LoadingSpinner label="Loading departments…" />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {students && (
        <div className="department-grid">
          {countByDepartment(students).map(({ key, name, count }) => (
            <Link
              key={key}
              to={`/students?department=${encodeURIComponent(key)}`}
              className="panel department-card"
            >
              <strong>{key}</strong>
              <span>{name}</span>
              <small>
                {count} {count === 1 ? 'student' : 'students'}
              </small>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
