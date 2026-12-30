import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import StudentForm from '../components/StudentForm.jsx';
import { useApp } from '../context/AppContext.jsx';
import { createStudent } from '../services/studentService.js';

export default function AddStudent() {
  const { notify } = useApp();
  const navigate = useNavigate();

  async function handleSubmit(student) {
    await createStudent(student);
    notify(`${student.name} was added`);
    navigate('/students');
  }

  return (
    <>
      <PageHeader title="Add student" description="All fields are required" />
      <StudentForm submitLabel="Submit" onSubmit={handleSubmit} />
    </>
  );
}
