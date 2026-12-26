
import { BriefcaseBusiness, GraduationCap, ArrowUpRight } from "lucide-react";
import "./Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-heading">
        <span className="section-label">04 / MY JOURNEY</span>
        <h2>Experience & <span>education.</span></h2>
        <p>
          My academic background and professional learning
          experiences that have shaped my journey in technology.
        </p>
      </div>

      <div className="experience-layout">
        <div className="experience-column">
          <div className="experience-column-heading">
            <BriefcaseBusiness size={21} />
            <h3>Experience</h3>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot"></span>

              <div className="timeline-date">6 MONTHS</div>

              <h4>AI Developer Intern</h4>

              <p className="timeline-place">
                Professional Internship
              </p>

              <p className="timeline-description">
                Gained practical experience in AI development
                and worked on application development, problem
                solving and exploring AI-based technologies.
              </p>

              <div className="timeline-tags">
                <span>Python</span>
                <span>AI</span>
                <span>Development</span>
              </div>
            </div>
          </div>
        </div>

        <div className="experience-column">
          <div className="experience-column-heading">
            <GraduationCap size={23} />
            <h3>Education</h3>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot"></span>

              <div className="timeline-date">BACHELOR'S DEGREE</div>

              <h4>Electronics & Computer Engineering</h4>

              <p className="timeline-place">
                Pravara Rural Engineering College, Loni
              </p>

              <p className="timeline-description">
                Completed a Bachelor's degree with a strong
                academic foundation in engineering, programming
                and computer-related technologies.
              </p>

              <div className="timeline-tags">
                <span>SPPU</span>
                <span>CGPA 8.91</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="journey-note">
        <div>
          <span>ALWAYS LEARNING</span>
          <h3>Growing through every line of code.</h3>
        </div>

        <a
          href="#contact"
          className="journey-link"
        >
          LET'S CONNECT <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

export default Experience;
 