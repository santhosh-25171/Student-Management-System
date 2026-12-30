import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { UserPlus, Users } from 'lucide-react';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import DepartmentFilter from '../components/DepartmentFilter.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Pagination from '../components/Pagination.jsx';
import SearchBar from '../components/SearchBar.jsx';
import StudentTable from '../components/StudentTable.jsx';
import YearFilter from '../components/YearFilter.jsx';
import { useApp } from '../context/AppContext.jsx';
import useFetch from '../hooks/useFetch.js';
import { deleteStudent, getStudents } from '../services/studentService.js';
import { filterStudents } from '../utils/students.js';

export default function ViewStudents() {
  const { settings, notify } = useApp();
  const { data: students, loading, error, reload } = useFetch(getStudents);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Filters live in the URL, so they survive a refresh and the Back button.
  const [params, setParams] = useSearchParams();
  const search = params.get('search') ?? '';
  const department = params.get('department') ?? '';
  const year = params.get('year') ?? '';
  const hasFilters = Boolean(search || department || year);

  // shortcut: filters and pages in the browser, move to API query params past a few thousand students.
  const matches = filterStudents(students ?? [], { search, department, year });
  const pageCount = Math.max(1, Math.ceil(matches.length / settings.rowsPerPage));
  const page = Math.min(Math.max(1, parseInt(params.get('page'), 10) || 1), pageCount);
  const start = (page - 1) * settings.rowsPerPage;
  const visible = matches.slice(start, start + settings.rowsPerPage);

  function setParam(name, value) {
    const next = new URLSearchParams(params);
    if (name !== 'page') next.delete('page');
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteStudent(toDelete.id);
      notify(`${toDelete.name} was deleted`);
      reload();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  }

  return (
    <>
      <PageHeader title="Students">
        <Link to="/students/add" className="btn btn-primary">
          <UserPlus aria-hidden="true" /> Add student
        </Link>
      </PageHeader>

      {loading && <LoadingSpinner label="Loading students…" />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {students && (
        <section className="panel panel-flush">
          <div className="filter-row">
            <SearchBar value={search} onChange={(value) => setParam('search', value)} />
            <DepartmentFilter
              students={students}
              value={department}
              onChange={(value) => setParam('department', value)}
            />
            <YearFilter value={year} onChange={(value) => setParam('year', value)} />
            {hasFilters && (
              <button type="button" className="btn btn-link" onClick={() => setParams({}, { replace: true })}>
                Clear filters
              </button>
            )}
          </div>

          {matches.length > 0 ? (
            <>
              <StudentTable students={visible} onDelete={setToDelete} />
              <div className="table-footer">
                <span role="status">
                  Showing {start + 1}–{start + visible.length} of {matches.length}
                </span>
                <Pagination page={page} pageCount={pageCount} onChange={(value) => setParam('page', String(value))} />
              </div>
            </>
          ) : (
            <div className="state-message" role="status">
              <Users aria-hidden="true" />
              <p>
                {hasFilters
                  ? 'No students match these filters'
                  : 'No students yet. Add the first student to get started.'}
              </p>
            </div>
          )}
        </section>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete student?"
          message={`${toDelete.name} (${toDelete.registerNumber}) will be permanently deleted. This cannot be undone.`}
          confirmLabel="Delete"
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}
