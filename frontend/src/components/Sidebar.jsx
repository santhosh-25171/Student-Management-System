import { Link, useLocation } from 'react-router-dom';
import { Building2, GraduationCap, LayoutDashboard, Settings, UserPlus, Users } from 'lucide-react';

const LINKS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/students/add', label: 'Add student', icon: UserPlus },
  { to: '/departments', label: 'Departments', icon: Building2 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onNavigate }) {
  const { pathname } = useLocation();
  // Student details and edit pages belong to the Students section.
  const current =
    LINKS.find(({ to }) => to === pathname)?.to ??
    (pathname.startsWith('/students/') ? '/students' : null);

  return (
    <aside id="sidebar" className={`sidebar ${open ? 'is-open' : ''}`}>
      <div className="sidebar-brand">
        <GraduationCap aria-hidden="true" />
        <span className="sidebar-label">Student Management</span>
      </div>
      <nav aria-label="Main">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="sidebar-link"
            title={label}
            aria-current={to === current ? 'page' : undefined}
            onClick={onNavigate}
          >
            <Icon aria-hidden="true" />
            <span className="sidebar-label">{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
