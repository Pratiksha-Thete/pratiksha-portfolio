
import { ArrowUpRight } from "lucide-react";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <span className="section-label">01 / ABOUT ME</span>
        <h2>
          A little about <span>me.</span>
        </h2>
      </div>

      <div className="about-content">

        <div className="about-left">
          <p className="about-intro">
            I'm Pratiksha, an aspiring Software Developer
            passionate about building meaningful digital
            experiences through technology.
          </p>

          <p className="about-description">
            I hold a Bachelor's degree in Electronics and
            Computer Engineering and have completed a
            six-month AI Developer internship. I enjoy
            developing web applications, exploring AI
            technologies, and solving real-world problems
            through clean and practical solutions.
          </p>

          <a href="#projects" className="about-link">
            EXPLORE MY WORK
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="about-right">

          <div className="about-info-card">
            <span>EDUCATION</span>
            <h3>B.E. Electronics & Computer Engineering</h3>
            <p>Pravara Rural Engineering College, Loni</p>
          </div>

          <div className="about-info-card">
            <span>EXPERIENCE</span>
            <h3>6 Months</h3>
            <p>AI Developer Internship</p>
          </div>

          <div className="about-info-card">
            <span>CAREER FOCUS</span>
            <h3>Software Development</h3>
            <p>Full Stack Development · Python · AI</p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default About;
