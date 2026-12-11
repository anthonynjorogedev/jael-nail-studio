
import { useState } from "react";
import { CalendarDays, Clock, MessageCircle } from "lucide-react";
import "../styles/Booking.css";

function Booking() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        notes: "",
    });

    const today = new Date().toISOString().split("T")[0];

    function handleChange(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    }

    function handleBooking(event) {
        event.preventDefault();

        const message = `Hello JAEL Nail Studio! I'd like to request an appointment.

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Preferred date: ${form.date}
Preferred time: ${form.time}
Additional details: ${form.notes || "None"}

Please confirm availability. Thank you!`;

        const whatsappURL = `https://wa.me/254792942628?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    }

    return (
        <section className="booking-section" id="booking">
            <div className="booking-intro">
                <span className="booking-eyebrow">YOUR MOMENT OF BEAUTY</span>

                <h2>
                    Let's make
                    <br />
                    <em>time for you.</em>
                </h2>

                <p>
                    Beautiful nails are just an appointment away.
                    Tell us what you're looking for and request
                    your preferred appointment.
                </p>

                <div className="booking-note">
                    <CalendarDays size={21} />
                    <div>
                        <strong>Simple appointment requests</strong>
                        <span>Choose your service, date and preferred time.</span>
                    </div>
                </div>

                <div className="booking-note">
                    <MessageCircle size={21} />
                    <div>
                        <strong>Direct WhatsApp contact</strong>
                        <span>We'll confirm your appointment through WhatsApp.</span>
                    </div>
                </div>
            </div>

            <div className="booking-form-container">
                <div className="booking-form-heading">
                    <span>JAEL NAIL STUDIO</span>
                    <h3>Request an appointment</h3>
                    <p>Fill in your details below.</p>
                </div>

                <form onSubmit={handleBooking} className="booking-form">
                    <div className="booking-field">
                        <label htmlFor="booking-name">Full name</label>
                        <input
                            id="booking-name"
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="booking-field">
                        <label htmlFor="booking-phone">Your phone number</label>
                        <input
                            id="booking-phone"
                            type="tel"
                            name="phone"
                            placeholder="e.g. 07XXXXXXXX"
                            value={form.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="booking-field">
                        <label htmlFor="booking-service">Choose a service</label>
                        <select
                            id="booking-service"
                            name="service"
                            value={form.service}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select a service</option>
                            <option value="Gel Manicure">Gel Manicure</option>
                            <option value="Acrylic Nails">Acrylic Nails</option>
                            <option value="Nail Art">Nail Art</option>
                            <option value="Nail Extensions">Nail Extensions</option>
                        </select>
                    </div>

                    <div className="booking-row">
                        <div className="booking-field">
                            <label htmlFor="booking-date">Preferred date</label>
                            <input
                                id="booking-date"
                                type="date"
                                name="date"
                                min={today}
                                value={form.date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="booking-field">
                            <label htmlFor="booking-time">Preferred time</label>
                            <select
                                id="booking-time"
                                name="time"
                                value={form.time}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select time</option>
                                <option value="9:00 AM">9:00 AM</option>
                                <option value="10:00 AM">10:00 AM</option>
                                <option value="11:00 AM">11:00 AM</option>
                                <option value="12:00 PM">12:00 PM</option>
                                <option value="1:00 PM">1:00 PM</option>
                                <option value="2:00 PM">2:00 PM</option>
                                <option value="3:00 PM">3:00 PM</option>
                                <option value="4:00 PM">4:00 PM</option>
                                <option value="5:00 PM">5:00 PM</option>
                            </select>
                        </div>
                    </div>

                    <div className="booking-field">
                        <label htmlFor="booking-notes">
                            Additional details (optional)
                        </label>
                        <textarea
                            id="booking-notes"
                            name="notes"
                            placeholder="Tell us about your preferred nail design..."
                            rows="3"
                            value={form.notes}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="booking-submit">
                        REQUEST APPOINTMENT
                        <MessageCircle size={18} />
                    </button>

                    <p className="booking-disclaimer">
                        Your appointment is not confirmed until JAEL Nail
                        Studio responds to your request.
                    </p>
                </form>
            </div>
        </section>
    );
}

export default Booking;
