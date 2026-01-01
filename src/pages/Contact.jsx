import React, { useRef } from "react";
import "./Contact.css";
import emailjs from "emailjs-com";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_11876w9",
        "template_1ipnnki",
        form.current,
        "q5QtNV0SPEYSVOKMD"
      )
      .then(
        () => {
          alert("Message sent successfully ✅");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message ❌");
          console.log(error.text);
        }
      );
  };

  return (
    <section className="contact-section">
      <h2 className="contact-title">Contact Us</h2>

      <div className="contact-container">
        {/* LEFT INFO */}
        <div className="contact-info">
          <div className="info-box">
            <LocationOnIcon className="icon" />
            <div>
              <h4>Address</h4>
              <p>Indore, Madhya Pradesh, India</p>
            </div>
          </div>

          <div className="info-box">
            <PhoneIcon className="icon" />
            <div>
              <h4>Phone</h4>
              <p>+91 97525 41428</p>
            </div>
          </div>

          <div className="info-box">
            <EmailIcon className="icon" />
            <div>
              <h4>Email</h4>
              <p>support@ngohelpus.org</p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form ref={form} className="contact-form" onSubmit={sendEmail}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
