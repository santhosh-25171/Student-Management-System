import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/** Page title row. `children` holds the page's action buttons. */
export default function PageHeader({ title, description, backTo, children }) {
  return (
    <div className="page-header">
      <title>{`${title} | Student Management System`}</title>
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      <div className="page-actions">
        {backTo && (
          <Link to={backTo} className="btn btn-outline-secondary">
            <ArrowLeft aria-hidden="true" /> Back
          </Link>
        )}
        {children}
      </div>
    </div>
  );
}
