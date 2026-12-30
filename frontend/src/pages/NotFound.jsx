import PageHeader from '../components/PageHeader.jsx';

export default function NotFound() {
  return (
    <PageHeader
      title="Page not found"
      description="The address may be mistyped, or the page may have moved"
      backTo="/"
    />
  );
}
