export default function Input({ id, labelText, errorMessage, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {labelText}
      </label>
      <input id={id} {...props} />
      {errorMessage && (
        <div className="invalid-feedback d-block">{errorMessage}</div>
      )}
    </div>
  );
}
