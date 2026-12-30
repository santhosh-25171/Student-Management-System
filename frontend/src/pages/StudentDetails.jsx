import { Link, useLocation, useParams } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import PageHeader from '../components/PageHeader.jsx';
import useFetch from '../hooks/useFetch.js';
import { getStudentById } from '../services/studentService.js';
import { departmentName, yearLabel } from '../utils/students.js';

export default function StudentDetails() {
  const { id } = useParams();
  const { state, pathname } = useLocation();
  const { data: student, loading, error, reload } = useFetch(getStudentById, id);

  return (
    <>
      <PageHeader title="Student details" backTo={`/students${state?.listSearch ?? ''}`}>
        {student && (
          <Link to={`${pathname}/edit`} state={state} className="btn btn-primary">
            <Pencil aria-hidden="true" /> Edit
          </Link>
        )}
      </PageHeader>
      {loading && <LoadingSpinner label="Loading student…" />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {student && (
        <section className="panel panel-flush">
          <dl className="details-list">
            <div>
              <dt>Register number</dt>
              <dd>
                <span className="register-number">{student.registerNumber}</span>
              </dd>
            </div>
            <div>
              <dt>Student name</dt>
              <dd>{student.name}</dd>
            </div>
            <div>
              <dt>Department</dt>
              <dd>{departmentName(student.department)}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{yearLabel(student.year)}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${student.email}`}>{student.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone number</dt>
              <dd>
                <a href={`tel:${student.phone}`}>{student.phone}</a>
              </dd>
            </div>
          </dl>
        </section>
      )}
    </>
  );
}
