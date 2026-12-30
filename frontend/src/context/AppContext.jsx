import { createContext, useContext, useEffect, useState } from 'react';
import { CircleAlert, CircleCheck, X } from 'lucide-react';

const STORAGE_KEY = 'sms-settings';

export const DEFAULT_SETTINGS = {
  profileName: 'Administrator',
  profileEmail: '',
  profileRole: 'College Administrator',
  rowsPerPage: 10,
  compactTable: false,
  sidebarCollapsed: false,
};

function readSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

const AppContext = createContext(null);

export const useApp = () => useContext(AppContext);

/** Shares the saved settings and the success/error notifications with every page. */
export function AppProvider({ children }) {
  const [settings, setSettings] = useState(readSettings);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), toast.type === 'error' ? 8000 : 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  /** Shows one notification at a time; a new one replaces the last. */
  const notify = (message, type = 'success') => setToast({ message, type });

  /** Returns true when the settings were stored in this browser. */
  function saveSettings(changes) {
    const next = { ...settings, ...changes };
    setSettings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return true;
    } catch {
      notify('Settings could not be saved in this browser', 'error');
      return false;
    }
  }

  return (
    <AppContext.Provider value={{ settings, saveSettings, notify }}>
      {children}
      <div className="toast-area" aria-live="polite">
        {toast && (
          <div className={`app-toast app-toast-${toast.type}`}>
            {toast.type === 'error' ? <CircleAlert /> : <CircleCheck />}
            <span>{toast.message}</span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Dismiss notification"
              onClick={() => setToast(null)}
            >
              <X />
            </button>
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}
