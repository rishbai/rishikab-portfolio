import { useEffect, useState, useRef } from "react";
import "./App.css";

export default function App() {
  // const [setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  // useEffect(() => {
  //   // const onScroll = () => {
  //   //   setScrollY(window.scrollY);
  //   // };

  //   window.addEventListener("scroll", onScroll);

  //   return () => {
  //     window.removeEventListener("scroll", onScroll);
  //   };
  // }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.2 }
    );

    observerRef.current = observer;

    const elements = document.querySelectorAll("[data-observe]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: "JavaScript" },
    { name: "Java" },
    { name: "TypeScript" },
    { name: "Python" },
    { name: "AWS" },
    { name: "React" },
    { name: "Terraform" },
    { name: "Docker" },
    { name: "Kubernetes" },
    { name: "Node.js" },
    { name: "PostgreSQL" },
    { name: "Azure" },
    { name: "ROS" },
    { name: "Linux" },
    { name: "HTML/CSS" },
    { name: "Angular" },
    { name: "VMware vSphere" },
    { name: "Vault" },
    { name: "REST APIs" },
    { name: "Agile/Scrum" },
    { name: "Git" }
  ];

  const experiences = [
    {
      title: "Software Engineer",
      company: "Bank of America",
      period: "July 2025 - Present",
      location: "New York City, NY",
      points: [
        "Leading the bank-wide adoption of Broadcom's VMware vSphere Foundation stack, architecting a distributed internal cloud platform consolidating infrastructure across 10+ engineering teams. Leading weekly demos for the Platform team, showcasing updates to the platform while remaining in communication with Broadcom.",
        "Building out the platform layer using VMware Tanzu, standardizing containerized deployments across all foundations.",
        "Automated infrastructure provisioning, reducing manual setup time and improving consistency across environments."
      ],
      tags: ["VMware", "Kubernetes", "Terraform"]
    },
    {
      title: "Software Engineering Intern",
      company: "Bank of America",
      period: "June 2024 - August 2024",
      location: "New York City, NY",
      points: [
        "Designed and built a backend entitlement system in Python using Azure SDK and REST APIs, modeling relational data schemas to support access control for thousands of enterprise users.",
        "Extended and maintained existing Terraform configurations to support scalable development environments.",
        "Integrated HashiCorp Vault to eliminate plaintext secret handling, improving security across 3+ critical internal services while collaborating with infrastructure and security engineering teams."
      ],
      tags: ["Python", "Azure", "Terraform"]
    },
    {
      title: "Software Engineer Intern",
      company: "SAS",
      period: "May 2023 - May 2024",
      location: "Cary, NC",
      points: [
        "Developed full-stack features for an NLP-powered chatbot serving internal stakeholders, building Flask backend services integrated with a responsive frontend.",
        "Deployed with GCP and built CI/CD pipelines that cut average release time in half and kept production stable across cycles.",
        "Wrote unit tests using Pytest and participated in peer code reviews to maintain code quality and system reliability."
      ],
      tags: ["Flask", "Google Cloud", "NLP"]
    },
    {
      title: "Undergraduate Research Assistant",
      company: "NCSU f1tenth Lab",
      period: "August 2023 - February 2024",
      location: "Raleigh, NC",
      points: [
        "Developed autonomous driving algorithms using ROS on Linux, improving vehicle control and responsiveness in high-speed navigation.",
        "Automated test environments using containerization to improve experiment reproducibility and streamline research workflows."
      ],
      tags: ["ROS", "Linux", "Python"]
    }
  ];


  return (
    <div className="app">
      {/* Animated Orbs Background */}
      <div className="background">
        {[...Array(27)].map((_, i) => (
          <span key={i}></span>
        ))}
      </div>


      {/* Content */}
      <div className="content">
        {/* Hero */}
        <section className="hero">
          <h1>Rishika Baichwal</h1>
          <p className="desc">
            I'm a software engineer passionate about creative problem solving.
            I love building intuitive systems, exploring new technologies, and turning
            creative ideas into accessible tools! I have experience in backend infrastructure
            and fullstack work.
          </p>
          <a href="/Rishika_Baichwal_RESUME.pdf" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <button className="cta">View Resume</button>
          </a>
        </section>

        {/* About */}
        <section
          id="about"
          data-observe
          className={`about ${visibleSections.has("about") ? "visible" : ""}`}
        >
          <img src="/profilepic.jpeg" className="photo" />
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              Hi, my name is Rishika Baichwal and I am a 2025 grad from NC State University.
              I have extensive experience in cloud infrastructure, including services such as
              Terraform, Azure, AWS, VMware, and Tanzu Kubernetes. At Bank of America,
              I have had the opportunity to spearhead the implementation of the VMware vSphere foundation.
              This involves everything from platform setup to application deployments.
              This work has me leading a team against set timelines and goals, putting me on track to become a product owner.
            </p>
            <p>
              This experience has amplified my interest in Product Management. 
              Everything from client-facing conversations to technical execution has shown me that PM sits at the 
              intersection of understanding people and building solutions. 
              I naturally think about how products could be better.
              I really enjoy using an app and mentally redesigning the parts that bug me.
             
             Other than that, my interests are music (mostly listening), watching basketball (Lakers), reading (everything),
              and listening to podcasts (mostly tech)!
            </p>
            <span className="location">📍 New York City, NY</span>
          </div>
        </section>

        {/* My Skills */}
        <section
          id="skills"
          data-observe
          className={`skills-section ${visibleSections.has("skills") ? "visible" : ""}`}
        >
          <h2>My Skills</h2>

          {[0, 1, 2].map((rowIndex) => {
            let rowSkills;
            if (rowIndex === 0) {
              rowSkills = skills.slice(0, 7);
            } else if (rowIndex === 1) {
              rowSkills = skills.slice(7, 14);
            } else {
              rowSkills = skills.slice(14, 21);
            }

            return (
              <div
                key={rowIndex}
                className={`skills-row ${rowIndex % 2 === 0 ? "scroll-left" : "scroll-right"}`}
              >
                {rowSkills.map((skill, i) => (
                  <div key={`${rowIndex}-${i}`} className="skill">
                    {skill.name}
                  </div>
                ))}
              </div>
            );
          })}
        </section>

        {/* Experience */}
        <section id="experience" data-observe className="experience-section">
          <h2>Experience</h2>
          <p className="subtitle">My professional journey and experiences</p>

          <div className="timeline">
            <div className="timeline-line" />

            {experiences.map((exp, i) => (
              <div
                key={i}
                id={`exp-${i}`}
                data-observe
                className={`experience-card ${visibleSections.has(`exp-${i}`) ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 0.2}s` }}
              >
                <div className="timeline-dot" />

                <div className="card-content">
                  <div className="card-header">
                    <div>
                      <h3>{exp.title}</h3>
                      <p className="company">{exp.company}</p>
                    </div>
                    <span className="period">{exp.period}</span>
                  </div>

                  <ul className="points">
                    {exp.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>

                  <div className="tags">
                    {exp.tags.map((tag, j) => (
                      <span key={j} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          data-observe
          className={`contact-section ${visibleSections.has("contact") ? "visible" : ""}`}
        >
          <h2>Reach Out!</h2>

          <div className="contact-grid">

            <div className="contact-info">

              <div className="info-item">
                <div className="info-label">Email</div>
                <div className="info-value">
                  <a href="mailto:rishbaichwal@gmail.com">rishbaichwal@gmail.com</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-label">Location</div>
                <div className="info-value">New York, NY</div>
              </div>

              <div className="info-item">
                <div className="info-label">My Socials</div>
                <div className="social-links">
                  <a href="https://linkedin.com/in/rishikabaichwal" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
    </div>
  );
}