
import { ArrowUpRight } from "lucide-react";
import "../styles/Services.css";

const services = [
    {
        number: "01",
        name: "Gel Manicure",
        description:
            "A polished, glossy finish with beautiful colour and a clean, elegant look.",
        price: "From KSh 1,500",
        image: "/images/gel-manicure.webp",
    },
    {
        number: "02",
        name: "Acrylic Nails",
        description:
            "Beautifully sculpted extensions with your choice of length, shape and finish.",
        price: "From KSh 2,500",
        image: "/images/acrylic-nails.webp",
    },
    {
        number: "03",
        name: "Nail Art",
        description:
            "Creative details and unique designs that bring your personal style to life.",
        price: "From KSh 500",
        image: "/images/nail-art.webp",
    },
    {
        number: "04",
        name: "Nail Extensions",
        description:
            "Elegant extensions designed to complement your hands and personal style.",
        price: "From KSh 2,000",
        image: "/images/nail-extensions.webp",
    },
];

function Services() {
    return (
        <section className="services-section" id="services">
            <div className="services-heading">
                <span className="services-eyebrow">WHAT WE OFFER</span>

                <h2>
                    Our beauty
                    <br />
                    <em>services.</em>
                </h2>

                <p>
                    Thoughtfully delivered nail services designed to
                    bring out your style, confidence and individuality.
                </p>
            </div>

            <div className="services-grid">
                {services.map((service) => (
                    <article className="service-card" key={service.number}>
                        <div className="service-image">
                            <img
                                src={service.image}
                                alt={service.name}
                                loading="lazy"
                            />
                            <span className="service-number">
                                {service.number}
                            </span>
                        </div>

                        <div className="service-details">
                            <div>
                                <h3>{service.name}</h3>
                                <p>{service.description}</p>
                                <span className="service-price">
                                    {service.price}
                                </span>
                            </div>

                            <a
                                href="#booking"
                                className="service-arrow"
                                aria-label={`Book ${service.name}`}
                            >
                                <ArrowUpRight size={20} />
                            </a>
                        </div>
                    </article>
                ))}
            </div>

            <div className="services-bottom">
                <span>YOUR NAILS, YOUR STYLE, YOUR MOMENT.</span>
                <a href="#booking">BOOK YOUR APPOINTMENT →</a>
            </div>
        </section>
    );
}

export default Services;
