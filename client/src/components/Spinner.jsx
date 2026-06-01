export default function Spinner({ label = "Loading..." }) {
  return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">{label}</span>
      </div>
      <p className="mt-2 text-muted mb-0">{label}</p>
    </div>
  );
}
