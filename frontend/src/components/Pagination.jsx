import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, pageCount, onChange }) {
  return (
    <nav className="pager" aria-label="Student list pages">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft aria-hidden="true" /> Previous
      </button>
      <span>
        Page {page} of {pageCount}
      </span>
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        disabled={page >= pageCount}
        onClick={() => onChange(page + 1)}
      >
        Next <ChevronRight aria-hidden="true" />
      </button>
    </nav>
  );
}
