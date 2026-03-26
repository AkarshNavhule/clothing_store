import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch, placeholder = "Search products..." }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  const clear = () => {
    setValue("");
    onSearch("");
  };

  return (
    <div className="searchbar">
      <span className="searchbar-icon">🔍</span>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="searchbar-input"
      />
      {value && (
        <button className="searchbar-clear" onClick={clear}>✕</button>
      )}
    </div>
  );
}

export default SearchBar;
