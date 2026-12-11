
import {
    MapPin,
    Phone,
    Clock,
    ArrowUpRight,
} from "lucide-react";

import "../styles/Contact.css";

function Contact() {
    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">
                <div className="contact-heading">
                    <span className="section-eyebrow">GET IN TOUCH</span>
                    <h2>
                        Let's make your
                        <br />
                        next set beautiful.
                    </h2>
                    <p>
                        Ready for your next nail appointment? Get in touch
                        with Jael and let's find a time that works for you.
                    </p>
                </div>

                <div className="contact-grid">
                    <a
                        href="https://wa.me/254792942628"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-card"
                    >
                        <span className="contact-icon">
                            <Phone size={22} />
                        </span>
                        <h3>WhatsApp / Phone</h3>
                        <p>0792 942 628</p>
                        <span className="contact-link">
                            Contact us <ArrowUpRight size={16} />
                        </span>
                    </a>

                    <div className="contact-card">
                        <span className="contact-icon">
                            <MapPin size={22} />
                        </span>
                        <h3>Our Location</h3>
                        <p>Thika Town, Kenya</p>
                        <span className="contact-link">
                            Find us in Thika
                        </span>
                    </div>

                    <div className="contact-card">
                        <span className="contact-icon">
                            <Clock size={22} />
                        </span>
                        <h3>Appointments</h3>
                        <p>By appointment</p>
                        <span className="contact-link">
                            Book your visit
                        </span>
                    </div>
                </div>

                <div className="contact-map">
                    <iframe
                        title="Map showing Thika Town"
                        src="https://maps.google.com/maps?q=Thika%20Town%2C%20Kenya&output=embed"
                        width="100%"
                        height="350"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                    />
                </div>

                <div className="contact-directions">
                    <a
                        href="https://www.google.com/maps/search/?api=1&query=Thika+Town+Kenya"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Get directions <ArrowUpRight size={16} />
                    </a>
                </div>
            </div>

            <footer className="studio-footer">
                <div className="footer-brand">
                    <span>JAEL</span>
                    <small>NAIL STUDIO</small>
                </div>

                <p>Where beauty meets detail.</p>

                <div className="footer-bottom">
                    <span>© {new Date().getFullYear()} JAEL Nail Studio.</span>
                    <span>Thika, Kenya</span>
                </div>
            </footer>
        </section>
    );
}

export default Contact;
