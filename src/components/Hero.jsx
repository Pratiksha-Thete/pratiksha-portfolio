
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import image from "/images/myimage.png";
import "./Hero.css";
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <div className="hero-status">
          <span className="status-dot"></span>
          OPEN TO OPPORTUNITIES
        </div>

        <p className="hero-greeting">
          HELLO, I'M PRATIKSHA THETE.
        </p>

        <h1>
          I build
          <span className="hero-blue"> digital</span>
          <br />
          experiences
          <br />
          that <span className="hero-outline">matter.</span>
        </h1>

        <p className="hero-description">
          Software Developer passionate about building
          modern web applications, solving real-world
          problems and exploring AI-powered technologies.
        </p>

        <div className="hero-tech">
          <span>React.js</span>
          <span>Python</span>
          <span>Node.js</span>
          <span>MongoDB</span>
        </div>

        <div className="hero-actions">

          <a href="#projects" className="hero-primary-btn">
            Explore My Work
            <ArrowUpRight size={18} />
          </a>

          <a
            href="/resume.pdf"
            className="hero-secondary-btn"
            target="_blank"
            rel="noreferrer"
          >
            <Download size={17} />
            Download CV
          </a>

        </div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={16} />
          SCROLL TO EXPLORE
        </a>

      </div>

      <div className="hero-right">

        <div className="hero-image-wrapper">

          <div className="hero-image-background"></div>

          <div className="hero-image-placeholder">
  <img src={image} alt="Pratiksha Thete - Software Developer" />
</div>

          <div className="hero-floating-card">
            <span className="floating-icon">✳</span>
            <div>
              <strong>Developer</strong>
              <p>Always learning & building</p>
            </div>
          </div>

          <div className="hero-side-text">
            DESIGN · DEVELOP · CREATE
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
