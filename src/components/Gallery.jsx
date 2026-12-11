
import { useState } from "react";
import "../styles/Gallery.css";

const galleryImages = [
    {
        image: "/images/gel-manicure.webp",
        title: "The Nude Edit",
        category: "GEL MANICURE",
        className: "gallery-featured",
    },
    {
        image: "/images/acrylic-nails.webp",
        title: "Sculpted Elegance",
        category: "ACRYLIC NAILS",
        className: "",
    },
    {
        image: "/images/nail-art.webp",
        title: "Golden Details",
        category: "NAIL ART",
        className: "",
    },
    {
        image: "/images/nail-extensions.webp",
        title: "Classic French",
        category: "NAIL EXTENSIONS",
        className: "",
    },
];

function Gallery() {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section className="gallery-section" id="gallery">
            <div className="gallery-heading">
                <div>
                    <span className="gallery-eyebrow">A LITTLE INSPIRATION</span>
                    <h2>
                        The art of
                        <br />
                        <em>beautiful nails.</em>
                    </h2>
                </div>

                <p>
                    Every detail matters. Explore a selection of nail
                    styles and finishes that celebrate individual beauty.
                </p>
            </div>

            <div className="gallery-grid">
                {galleryImages.map((item, index) => (
                    <button
                        type="button"
                        className={`gallery-item ${item.className}`}
                        key={item.image}
                        onClick={() => setSelectedImage(item)}
                        aria-label={`View ${item.title}`}
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                        />

                        <span className="gallery-overlay">
                            <span className="gallery-category">
                                {item.category}
                            </span>
                            <span className="gallery-title">{item.title}</span>
                            <span className="gallery-view">VIEW IMAGE ↗</span>
                        </span>
                    </button>
                ))}
            </div>

            <div className="gallery-footer">
                <span>BEAUTY IS FOUND IN THE DETAILS.</span>
                <a href="#booking">BOOK YOUR NAIL EXPERIENCE ↗</a>
            </div>

            {selectedImage && (
                <div
                    className="gallery-lightbox"
                    onClick={() => setSelectedImage(null)}
                    role="presentation"
                >
                    <button
                        type="button"
                        className="gallery-close"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Close image"
                    >
                        ×
                    </button>

                    <div
                        className="gallery-lightbox-content"
                        onClick={(event) => event.stopPropagation()}
                        role="presentation"
                    >
                        <img src={selectedImage.image} alt={selectedImage.title} />
                        <div className="lightbox-caption">
                            <span>{selectedImage.category}</span>
                            <h3>{selectedImage.title}</h3>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Gallery;
