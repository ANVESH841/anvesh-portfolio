import React from "react";
import { ArrowRight, Download, Github, Linkedin, Mail, Server, Database, Cloud, Briefcase, Code2 } from "lucide-react";

const skills = {
  Languages: ["Java", "Python", "C++", "JavaScript", "TypeScript", "SQL"],
  Backend: ["Spring Boot", "Node.js", "REST APIs", "Microservices", "Distributed Systems"],
  Cloud: ["AWS", "Databricks", "Azure", "Google Cloud", "CloudFormation", "AWS CDK"],
  Data: ["Spark", "Delta Lake", "Pandas", "NumPy", "DynamoDB", "MySQL", "MongoDB"],
  Tools: ["GitHub Actions", "Jenkins", "Terraform", "Kafka", "CI/CD", "System Design"]
};

const stats = [
  { value: "5+ Years", label: "Software engineering experience" },
  { value: "60%", label: "Manual tracking reduction" },
  { value: "40%", label: "Validation speed improvement" },
  { value: "2TB+", label: "Recovered through pipeline redesign" }
];

const experience = [
  {
    company: "Nike (via KForce)",
    role: "Senior Software Developer",
    period: "Mar 2025 – Present",
    points: [
      "Owned end-to-end development of a traceability platform for athlete testing workflows, reducing manual tracking and audit effort by 60%.",
      "Built backend and data systems using Java, Python, Databricks, and Spark for real-time analysis, dashboards, and recommendation workflows.",
      "Improved validation speed by 40% and saved 10+ hours per week through automation and workflow optimization.",
      "Resolved ingestion failures and helped recover 2TB+ of corrupted data through pipeline redesign and reprocessing."
    ]
  },
  {
    company: "Amazon Web Services",
    role: "Software Development Engineer I",
    period: "Oct 2022 – Nov 2023",
    points: [
      "Built backend services in Java and C++ for AWS compute services analyzing usage across millions of resources including EC2, Lambda, RDS, and EBS.",
      "Designed distributed processing pipelines with partitioned workloads and parallel compute for low-latency recommendations at scale.",
      "Enhanced observability with CloudWatch telemetry, monitoring, and logging pipelines to speed up incident detection and resolution.",
      "Improved deployment reliability and release visibility through stronger approval and monitoring workflows."
    ]
  },
  {
    company: "Blue Space Technologies",
    role: "Software Development Engineer II",
    period: "Nov 2023 – Jan 2025",
    points: [
      "Built a multi-channel communication platform with Node.js and PostgreSQL to unify calls, SMS, and email workflows.",
      "Designed event-driven messaging automation using Twilio and Google APIs, improving response speed and reducing missed follow-ups.",
      "Developed backend services for AI-driven voice and messaging automation to improve engagement and reduce unanswered calls."
    ]
  },
  {
    company: "Flipkart",
    role: "Software Engineer",
    period: "May 2019 – Jul 2021",
    points: [
      "Built scalable backend microservices using Java, Spring Boot, and MySQL for product catalog and inventory systems.",
      "Reduced checkout API latency from 1.8 seconds to 450 ms through query tuning and indexing improvements.",
      "Improved throughput during peak sales with caching and Kafka consumer partition optimization."
    ]
  }
];

const projects = [
  {
    title: "Athlete Testing Traceability Platform",
    text: "Built workflow automation for athlete testing submissions, report linking, validation, compliance reporting, and Slack-based visibility.",
    tags: ["Java", "Python", "Databricks", "Airtable", "Slack"]
  },
  {
    title: "Biomechanics Data Pipelines",
    text: "Developed ingestion and processing pipelines for biomechanics and mechanical testing data, plus dashboards for force, angle, stiffness, and experiment comparison.",
    tags: ["Python", "Spark", "Delta Lake", "Streamlit", "SQL"]
  },
  {
    title: "2D to 3D Footwear Workflow Systems",
    text: "Worked on backend services connecting design and testing systems to machine-ready 3D output generation and engineering workflows.",
    tags: ["TypeScript", "Node.js", "APIs", "Cloud Services"]
  },
  {
    title: "Cloud Resource Optimization Services",
    text: "Built backend services supporting large-scale compute optimization workflows and low-latency recommendations across cloud infrastructure.",
    tags: ["Java", "C++", "AWS", "CloudWatch"]
  }
];

function SkillGroup({ title, items, icon: Icon }) {
  return (
    <div className="card skill-card">
      <div className="skill-head">
        <Icon size={18} />
        <h3>{title}</h3>
      </div>
      <div className="tag-wrap">
        {items.map((item) => (
          <span className="tag" key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="nav">
          <div className="brand">Anvesh Motamarri</div>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div>
            <div className="eyebrow">Software Engineer • Backend • Distributed Systems • Data Platforms</div>
            <h1>Building reliable backend systems and data products that scale.</h1>
            <p className="hero-copy">
              I’m a software engineer with 5+ years of experience across Nike, AWS, Blue Space, and Flipkart. I build backend systems, distributed services, cloud workflows, and data platforms that improve engineering speed, reliability, and decision-making.
            </p>

            <div className="cta-row">
              <a className="button primary" href="#contact">
                Let’s Connect <ArrowRight size={16} />
              </a>
              <a className="button secondary" href="/Anvesh_Motamarri_Resume.pdf" download>
                <Download size={16} /> Download Resume
              </a>
            </div>
          </div>

          <div className="hero-panel">
            <div className="card stat-grid">
              {stats.map((item) => (
                <div className="stat" key={item.label}>
                  <div className="stat-value">{item.value}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="content">
        <section className="section">
          <div className="section-title">
            <span>Core Skills</span>
            <h2>Technical strengths</h2>
          </div>

          <div className="skills-grid">
            <SkillGroup title="Languages" items={skills.Languages} icon={Code2} />
            <SkillGroup title="Backend" items={skills.Backend} icon={Server} />
            <SkillGroup title="Cloud" items={skills.Cloud} icon={Cloud} />
            <SkillGroup title="Data" items={skills.Data} icon={Database} />
            <SkillGroup title="Tools" items={skills.Tools} icon={Briefcase} />
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-title">
            <span>Selected Projects</span>
            <h2>Recent work</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="card project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <div className="tag-wrap">
                  {project.tags.map((tag) => (
                    <span className="tag accent" key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-title">
            <span>Career</span>
            <h2>Experience highlights</h2>
          </div>

          <div className="timeline">
            {experience.map((item) => (
              <article className="card timeline-card" key={item.company}>
                <div className="timeline-top">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="company">{item.company}</p>
                  </div>
                  <span className="period">{item.period}</span>
                </div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-card">
            <div>
              <span>Get in touch</span>
              <h2>Open to backend and platform engineering opportunities</h2>
              <p>
                This portfolio is ready to deploy. Replace the placeholder social links with your real profile URLs, publish it on Vercel, and you’ll have a clean public portfolio link.
              </p>
            </div>

            <div className="contact-actions">
              <a className="button primary" href="mailto:anveshmotamarri@gmail.com">
                <Mail size={16} /> Email
              </a>
              <a className="button secondary" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn
              </a>
              <a className="button secondary" href="https://github.com/" target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
