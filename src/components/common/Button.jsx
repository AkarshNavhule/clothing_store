import "./Button.css";

function Button({ text, onClick, variant = "primary", size = "md", disabled = false, fullWidth = false, type = "button", children }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size}${fullWidth ? " btn-full" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children || text}
    </button>
  );
}

export default Button;
