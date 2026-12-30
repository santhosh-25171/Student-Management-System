import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';

export default function Layout() {
  const { settings } = useApp();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div
      className={`app-shell ${settings.sidebarCollapsed ? 'is-collapsed' : ''}`}
      onKeyDown={(event) => event.key === 'Escape' && closeMenu()}
    >
      <Sidebar open={menuOpen} onNavigate={closeMenu} />
      {menuOpen && <div className="sidebar-backdrop" onClick={closeMenu} />}
      <div className="app-main">
        <Navbar menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
