
import {
  Code2,
  Server,
  Database,
  BrainCircuit,
  Wrench
} from "lucide-react";

import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"]
  },
  {
    number: "02",
    title: "Backend Development",
    icon: Server,
    skills: ["Python", "Node.js", "Express.js", "FastAPI", "REST APIs"]
  },
  {
    number: "03",
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Supabase"]
  },
  {
    number: "04",
    title: "AI & Developer Tools",
    icon: BrainCircuit,
    skills: [
      "RAG",
      "LLMs",
      "LangChain",
      "Vector Search",
      "Git",
      "GitHub",
      "VS Code",
      "Postman"
    ]
  }
];

function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-heading">
        <span className="section-label">02 / MY EXPERTISE</span>

        <h2>
          Skills & <span>technologies.</span>
        </h2>

        <p>
          Technologies and tools I use to build applications,
          solve problems and explore new ideas.
        </p>
      </div>

      <div className="skills-grid">

        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div className="skill-card" key={group.number}>

              <div className="skill-card-top">
                <span className="skill-number">
                  {group.number}
                </span>

                <Icon size={25} strokeWidth={1.6} />
              </div>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Skills;
