
import "../styles/About.css";

function About() {
    return (
        <section className="about-section" id="about">
            <div className="about-image">
                <img
                    src="/images/jael-hero.webp"
                    alt="Nail artistry at JAEL Nail Studio"
                    loading="lazy"
                />
                <div className="about-image-label">
                    <span>JAEL</span>
                    <small>Beauty in every detail</small>
                </div>
            </div>

            <div className="about-content">
                <span className="about-eyebrow">GET TO KNOW US</span>

                <h2>
                    A little more
                    <br />
                    <em>about Jael.</em>
                </h2>

                <p>
                    Welcome to JAEL Nail Studio, a beauty space created
                    for those who appreciate elegance, creativity and
                    attention to detail.
                </p>

                <p>
                    From timeless, understated styles to beautiful nail
                    designs, our focus is on making every appointment
                    feel personal and every finish feel special.
                </p>

                <p>
                    Whether you're preparing for a special occasion or
                    simply treating yourself, there's always room for
                    a little extra beauty.
                </p>

                <a href="#services" className="about-link">
                    DISCOVER OUR SERVICES <span>→</span>
                </a>
            </div>
        </section>
    );
}

export default About;
