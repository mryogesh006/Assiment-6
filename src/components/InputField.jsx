const InputField = ({ label, type, value, onChange, error, name }) => {
  return (
    <div className="input-group">
      <label>{label}</label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={error ? "error-input" : ""}
      />

      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

export default InputField;