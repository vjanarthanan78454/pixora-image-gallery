function Lightbox({ image, onClose }) {
  // If no image is selected, display nothing
  if (!image) return null;

  return (
    <div
      className="lightbox"
      onClick={onClose}
      role="presentation"
    >
      {/* Close button */}
      <button
        className="close-button"
        onClick={onClose}
        aria-label="Close image preview"
      >
        ×
      </button>

      {/* Image preview */}
      <div
        className="lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={image.imageUrl}
          alt={image.title}
        />

        <h2>{image.title}</h2>

        <p>{image.description}</p>
      </div>
    </div>
  );
}

export default Lightbox;