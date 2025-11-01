export default function Clear({ onClear }) {
  return (
    <button className="btn btn-outline-danger delete" onClick={onClear}>
      Clear
    </button>
  );
}
