import "./Rating.css";

function Rating({ value = 0, reviews, size = "sm" }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className={`rating rating-${size}`}>
      <span className="stars">
        {stars.map((s) => (
          <span key={s} className={`star ${s <= Math.round(value) ? "filled" : s - 0.5 <= value ? "half" : ""}`}>★</span>
        ))}
      </span>
      <span className="rating-value">{value.toFixed(1)}</span>
      {reviews !== undefined && <span className="rating-reviews">({reviews})</span>}
    </div>
  );
}

export default Rating;
