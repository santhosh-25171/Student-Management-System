import { useEffect, useState } from 'react';

const LOADING = { data: null, loading: true, error: '' };

/** Runs load(arg) on mount and whenever arg changes. `load` must be a stable function. */
export default function useFetch(load, arg) {
  const [state, setState] = useState(LOADING);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState(LOADING);
    load(arg).then(
      (data) => active && setState({ data, loading: false, error: '' }),
      (error) => active && setState({ data: null, loading: false, error: error.message }),
    );
    return () => {
      active = false;
    };
  }, [load, arg, attempt]);

  return { ...state, reload: () => setAttempt((count) => count + 1) };
}
