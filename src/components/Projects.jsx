
import "./Projects.css";
import { Code2, ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "FULL STACK DEVELOPMENT",
    title: "Lavie",
    subtitle: "MERN E-commerce Platform",
    description:
      "A full-stack fashion e-commerce platform with product browsing, category pages, cart, wishlist, customer authentication and an admin panel for product management.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary"
    ],
    liveLink: "https://lavie-frontend-zeta.vercel.app/",
    githubLink: "https://github.com/Pratiksha-Thete"
  },
  {
    number: "03",
    category: "AI / GENERATIVE AI",
    title: "ResearchMate AI",
    subtitle: "RAG-Powered Research & Document Intelligence Assistant",
    description:
      "An AI-powered research assistant that allows users to upload and analyze PDF documents, generate summaries, compare documents and ask context-aware questions using Retrieval-Augmented Generation (RAG).",
    technologies: [
      "React.js",
      "Python",
      "FastAPI",
      "Supabase",
      "RAG",
      "Sentence Transformers",
      "Groq",
      "PyMuPDF"
    ],
    liveLink: "https://researchmate-ai-bice.vercel.app/",
    githubLink: "https://github.com/Pratiksha-Thete/researchmate-ai"
  },
  {
    number: "02",
    category: "AI / GENERATIVE AI",
    title: "AI Airline Support",
    subtitle: "RAG-Powered Customer Support Chatbot",
    description:
      "An AI-powered airline customer support chatbot that uses Retrieval-Augmented Generation to retrieve relevant information and provide context-aware responses.",
    technologies: [
      "Python",
      "React.js",
      "FastAPI",
      "RAG",
      "Supabase",
      "Groq"
    ],
    githubLink: "https://github.com/Pratiksha-Thete/rag-airline"
  },
  
  {
    number: "04",
    category: "WEB DEVELOPMENT",
    title: "Interview Preparation",
    subtitle: "Company-Wise Interview Preparation System",
    description:
      "A preparation platform that organizes company-wise aptitude and interview questions, helping candidates practise and prepare for recruitment processes.",
    technologies: [
      "Python",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap"
    ],
    githubLink: "https://github.com/Pratiksha-Thete"
  },
  {
    number: "05",
    category: "FULL STACK DEVELOPMENT",
    title: "Academic CRM",
    subtitle: "Academic & Training Management System",
    description:
      "An academic management system designed to organize student records, enquiries, training activities, placements, projects, accounts and performance.",
    technologies: [
      "Python",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap"
    ],
    githubLink: "https://github.com/Pratiksha-Thete"
  }
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <span className="section-label">03 / SELECTED WORK</span>
        <h2>
          Projects I've <span>built.</span>
        </h2>
        <p>
          A selection of projects where I've applied my skills
          to build practical applications and explore new technologies.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-card-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <h4>{project.subtitle}</h4>
              <p>{project.description}</p>
            </div>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-links">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link project-live-link"
                >
                  Live Demo <ExternalLink size={15} />
                </a>
              )}

              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  GitHub <Code2 size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
