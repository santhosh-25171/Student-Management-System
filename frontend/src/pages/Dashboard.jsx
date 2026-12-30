import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import CountChart from '../components/CountChart.jsx';
import DashboardCard from '../components/DashboardCard.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StudentTable from '../components/StudentTable.jsx';
import useFetch from '../hooks/useFetch.js';
import { getStudents } from '../services/studentService.js';
import { countByDepartment, countByYear, recentStudents } from '../utils/students.js';

function Statistics({ students }) {
  const total = students.length;
  const departments = countByDepartment(students);
  const byYear = countByYear(students).map((item) => ({ ...item, to: `/students?year=${item.key}` }));
  const byDepartment = departments
    .map((item) => ({ ...item, to: `/students?department=${encodeURIComponent(item.key)}` }))
    .sort((a, b) => b.count - a.count);

  return (
    <>
      <div className="row g-3 mb-3">
        <div className="col-lg-6 stat-column">
          <DashboardCard label="Total students" value={total} />
          <DashboardCard label="Total departments" value={departments.length} />
          <CountChart title="Students by year" items={byYear} total={total} quiet />
        </div>
        <div className="col-lg-6">
          <CountChart title="Students by department" items={byDepartment} total={total} />
        </div>
      </div>

      <section className="panel panel-flush">
        <div className="panel-heading">
          <h2>Recent students</h2>
          <Link to="/students">View all</Link>
        </div>
        {total ? (
          <StudentTable students={recentStudents(students)} />
        ) : (
          <p className="state-message">No students have been added yet</p>
        )}
      </section>
    </>
  );
}

export default function Dashboard() {
  const { data: students, loading, error, reload } = useFetch(getStudents);

  return (
    <>
      <PageHeader title="Dashboard">
        <Link to="/students/add" className="btn btn-primary">
          <UserPlus aria-hidden="true" /> Add student
        </Link>
      </PageHeader>
      {loading && <LoadingSpinner label="Loading dashboard…" />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {students && <Statistics students={students} />}
    </>
  );
}
