import { Link } from 'react-router-dom';
import { CircleUserRound, Menu, PanelLeft } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { USING_SAMPLE_DATA } from '../services/studentService.js';

export default function Navbar({ menuOpen, onOpenMenu }) {
  const { settings, saveSettings } = useApp();
  const today = new Date().toLocaleDateString('en-IN', { dateStyle: 'full' });

  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-btn d-lg-none"
        aria-label="Open menu"
        aria-controls="sidebar"
        aria-expanded={menuOpen}
        onClick={onOpenMenu}
      >
        <Menu />
      </button>
      <button
        type="button"
        className="icon-btn d-none d-lg-inline-flex"
        aria-label={settings.sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-controls="sidebar"
        aria-expanded={!settings.sidebarCollapsed}
        onClick={() => saveSettings({ sidebarCollapsed: !settings.sidebarCollapsed })}
      >
        <PanelLeft />
      </button>
      <span className="text-secondary small d-none d-md-inline">{today}</span>

      <div className="topbar-end">
        {USING_SAMPLE_DATA && (
          <span className="sample-badge" title="VITE_USE_SAMPLE_DATA is on. Changes are lost on refresh.">
            Sample data
          </span>
        )}
        <Link to="/settings" className="profile-link">
          <CircleUserRound aria-hidden="true" />
          <span>
            <strong>{settings.profileName}</strong>
            <small className="d-none d-sm-block">{settings.profileRole}</small>
          </span>
        </Link>
      </div>
    </header>
  );
}
