export default function ErrorMessage({ message }) {
  return (
    <div className="container my-3">
      <div className="alert alert-danger">{message}</div>
    </div>
  );
}
