
import {
  ArrowUpRight,
  Mail,
  Code2,
  MapPin
} from "lucide-react";

import "./Contact.css";

function Contact() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="contact-content">
          <span className="section-label">05 / GET IN TOUCH</span>

          <h2>
            Have a project in
            <span> mind?</span>
            <br />
            Let's talk.
          </h2>

          <p className="contact-description">
            I'm open to software development opportunities,
            collaborations and interesting projects.
            Feel free to reach out!
          </p>

          <a
            href="mailto:pratikshathete7@gmail.com"
            className="contact-email"
          >
            Let's work together
            <ArrowUpRight size={20} />
          </a>
        </div>

        <div className="contact-details">
          <div className="contact-detail">
            <Mail size={20} />
            <div>
              <span>EMAIL</span>
              <a href="mailto:pratikshathete7@gmail.com">
                pratikshathete7@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <MapPin size={20} />
            <div>
              <span>LOCATION</span>
              <p>India</p>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-social-icon">in</span>
            <div>
              <span>LINKEDIN</span>
              <a
                href="https://www.linkedin.com/in/pratiksha-thete-24a4312aa/"
                target="_blank"
                rel="noreferrer"
              >
                Connect with me
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <Code2 size={20} />
            <div>
              <span>GITHUB</span>
              <a
                href="https://github.com/Pratiksha-Thete"
                target="_blank"
                rel="noreferrer"
              >
                View my repositories
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="footer-logo">
          <img
            src="/images/mylogo.png"
            alt="PT Logo"
          />
        </a>

        <p>Designed & developed with care.</p>

        <span className="footer-copyright">
          © {new Date().getFullYear()} Pratiksha Thete
        </span>
      </footer>
    </>
  );
}

export default Contact;
    