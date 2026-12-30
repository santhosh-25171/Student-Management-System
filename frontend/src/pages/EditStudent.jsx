import { useLocation, useNavigate, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StudentForm from '../components/StudentForm.jsx';
import { useApp } from '../context/AppContext.jsx';
import useFetch from '../hooks/useFetch.js';
import { getStudentById, updateStudent } from '../services/studentService.js';

export default function EditStudent() {
  const { id } = useParams();
  const { state } = useLocation();
  const { notify } = useApp();
  const navigate = useNavigate();
  const { data: student, loading, error, reload } = useFetch(getStudentById, id);

  async function handleSubmit(changes) {
    await updateStudent(id, changes);
    notify(`${changes.name}'s details were updated`);
    navigate(`/students/${id}`, { state, replace: true });
  }

  return (
    <>
      <PageHeader
        title="Edit student"
        description={student && `${student.name}, ${student.registerNumber}`}
        backTo={`/students${state?.listSearch ?? ''}`}
      />
      {loading && <LoadingSpinner label="Loading student…" />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {student && <StudentForm student={student} submitLabel="Update" onSubmit={handleSubmit} />}
    </>
  );
}
