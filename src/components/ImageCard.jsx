function ImageCard({ image, onImageClick, isFavorite, onToggleFavorite }) {
  return (
    <article className="image-card">

      <div className="image-wrapper">
        <img
          src={image.imageUrl}
          alt={image.title}
          loading="lazy"
        />

        {/* Favourite button */}
        <button
          className="favorite-button"
          onClick={() => onToggleFavorite(image.id)}
          aria-label="Toggle favorite"
        >
          {isFavorite ? "♥" : "♡"}
        </button>

        {/* Image preview button */}
        <button
          className="view-button"
          onClick={() => onImageClick(image)}
        >
          View Image
        </button>
      </div>

      <div className="card-content">
        <span className="category">
          {image.category}
        </span>

        <h3>{image.title}</h3>

        <p>{image.description}</p>
      </div>

    </article>
  );
}

export default ImageCard;