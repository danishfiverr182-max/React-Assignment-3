function Card({ image, badge, title, description, stars, reviews, buttonText }) {
  return (
    <div className="card">
      <img
        src={image}
        alt={title}
        className="card-image"
      />

      <div className="card-body">

        {badge && <span className="card-badge">{badge}</span>}

        <h2 className="card-title">{title}</h2>

        <p className="card-description">{description}</p>

        <div className="card-meta">
          <span className="card-stars">{"★".repeat(stars)}{"☆".repeat(5 - stars)}</span>
          <span className="card-reviews">({reviews} reviews)</span>
        </div>

        <button className="card-button">{buttonText || "Learn More"}</button>
      </div>
    </div>
  );
}

export default Card;