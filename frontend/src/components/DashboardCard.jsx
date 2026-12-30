import CountUp from './reactbits/CountUp.jsx';

export default function DashboardCard({ label, value }) {
  return (
    <div className="panel stat-card">
      <p>{label}</p>
      <strong>
        <CountUp to={value} duration={0.8} separator="," />
      </strong>
    </div>
  );
}
