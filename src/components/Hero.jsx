
import "../styles/Hero.css";

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <span className="hero-eyebrow">
                    WELCOME TO JAEL NAIL STUDIO
                </span>

                <h1>
                    Beauty is in
                    <br />
                    <span>the details.</span>
                </h1>

                <p>
                    Discover beautiful nail artistry, elegant finishes
                    and professional nail care designed to make every
                    visit special.
                </p>

                <div className="hero-buttons">
                    <a href="#booking" className="hero-btn primary">
                        Book an Appointment
                    </a>

                    <a href="#services" className="hero-btn secondary">
                        Explore Services
                    </a>
                </div>

                <div className="hero-location">
                    <span className="location-line"></span>
                    YOUR BEAUTY DESTINATION IN THIKA
                </div>
            </div>

            <div className="hero-image-wrapper">
                <img
                    src="/images/jael-hero.webp"
                    alt="Elegant nude manicure at JAEL Nail Studio"
                    className="hero-image"
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                />

                <div className="hero-image-caption">
                    <span>JAEL NAIL STUDIO</span>
                    <small>Where beauty meets detail.</small>
                </div>
            </div>
        </section>
    );
}

export default Hero;
