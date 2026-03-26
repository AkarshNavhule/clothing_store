import "./Loader.css";

function Loader({ size = "md", text = "Loading..." }) {
  return (
    <div className="loader-wrap">
      <div className={`spinner spinner-${size}`}></div>
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
}

export default Loader;
