
export default function Lightbox() {
  return (
    <div
      aria-label="Image viewer"
      aria-modal="true"
      className="lb"
      id="lb"
      role="dialog"
    >
      {/* Left: Project details */}
      <div className="lb-details">
        <span className="lb-category" id="lbc">
          PROJECT
        </span>

        <h2 className="lbt" id="lbt"></h2>

        <p className="lb-description" id="lbd">
          Creative work by Cultre Boat.
        </p>
      </div>

      {/* Right: Project image */}
      <div className="lb-image-panel">
        <div className="lbi" id="lbi"></div>
      </div>

      <button aria-label="Close" className="lbx" id="lbx">
        ✕
      </button>

      <button aria-label="Previous" className="lbp" id="lbp">
        &larr;
      </button>

      <button aria-label="Next" className="lbn" id="lbn">
        &rarr;
      </button>
    </div>
  );
}
