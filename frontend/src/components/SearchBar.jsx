import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <Search aria-hidden="true" />
      <input
        type="search"
        className="form-control"
        placeholder="Search name or register number"
        aria-label="Search by name or register number"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
