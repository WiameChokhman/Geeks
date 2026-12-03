export default function Input({ label, name, value, onChange, errors = [] }) {
  return (
    <div className="input-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type="text"
        name={name}
        value={value}
        onChange={onChange}
      />
      {errors.length > 0 && (
        <div className="error-list">
          {errors.map((err, index) => (
            <span key={index} className="error-text">
              {err}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}