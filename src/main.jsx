import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skills = [
  { name: "Power Apps / Power Fx", level: 92, group: "Power Platform" },
  { name: "Power Automate", level: 94, group: "Power Platform" },
  { name: "Zapier", level: 91, group: "Automation" },
  { name: "Knack", level: 88, group: "Apps & Databases" },
  { name: "JavaScript", level: 87, group: "Development" },
  { name: "React.js", level: 82, group: "Development" },
  { name: "Node.js", level: 80, group: "Development" },
  { name: "MySQL", level: 84, group: "Databases" },
  { name: "AWS RDS", level: 76, group: "Databases" },
  { name: "Shopify Liquid", level: 84, group: "E-commerce" },
  { name: "Graph API", level: 78, group: "APIs" },
  { name: "Excel", level: 90, group: "Data & Reporting" },
];

const projects = [
  {
    title: "VBP Time Logger",
    category: "Apps & Databases",
    description:
      "Maintained and enhanced the VBP Time Logger application using Knack, supporting employee time tracking, account information, reporting structures and workflow improvements.",
    tags: ["Knack", "Time Tracking", "Database", "Automation"],
    icon: "⏱️",
  },
  {
    title: "ML Wallet",
    category: "Mobile Applications",
    description:
      "Developed and maintained ML Wallet, M Lhuillier's official mobile application that enables users to send and receive money, buy load, pay bills and access other financial services through their smartphones. The application serves as a digital bridge for Filipinos without access to traditional banking services while providing seamless access to M Lhuillier's nationwide branch network.",
    tags: ["React Native", "MySQL", "Mobile App", "Fintech"],
    icon: "💳",
  },
  {
    title: "Shopify Creation & Administration",
    category: "E-commerce",
    description:
      "Developed and administered Shopify solutions including storefront customization, Liquid development, product and customer workflows, team-member selection, Cash Gift functionality and fulfillment processes.",
    tags: ["Shopify", "Liquid", "JavaScript", "Administration"],
    icon: "🛍️",
  },
  {
    title: "Project Greenhouse — rewards.vbp.au",
    category: "E-commerce",
    description:
      "Created and administered the Project Greenhouse rewards platform, supporting Shopify configuration, custom functionality, workflows and ongoing platform administration.",
    tags: ["Shopify", "Project Greenhouse", "Administration", "Liquid"],
    icon: "🌱",
  },
  {
    title: "Incident Report Automation",
    category: "Automation",
    description:
      "Built an automated Incident Report solution using Microsoft SharePoint Lists, Microsoft Forms and Power Automate. Submitted reports are processed automatically and stored in OneDrive using populated Microsoft Word documents.",
    tags: [
      "SharePoint Lists",
      "Microsoft Forms",
      "Power Automate",
      "OneDrive",
      "Word",
    ],
    icon: "🚨",
  },
  {
    title: "Conflict of Interest Automation",
    category: "Automation",
    description:
      "Developed a Conflict of Interest reporting workflow using Microsoft SharePoint Lists, Microsoft Forms and Power Automate, with completed documents generated from Microsoft Word templates and stored in OneDrive.",
    tags: [
      "SharePoint Lists",
      "Microsoft Forms",
      "Power Automate",
      "OneDrive",
      "Word",
    ],
    icon: "⚖️",
  },
  {
    title: "Shopify Fulfillment Automation",
    category: "Automation",
    description:
      "Designed fulfillment workflows for split orders, Cash Gift handling, team-member assignment and automated notifications using Shopify, Zapier and custom JavaScript.",
    tags: ["Shopify", "Zapier", "JavaScript", "Liquid"],
    icon: "📦",
  },
  {
    title: "Atiman Application",
    category: "Apps & Databases",
    description:
      "Maintained and optimized a Knack-based business application while investigating latency, request volume and database/server performance.",
    tags: ["Knack", "Database", "Optimization"],
    icon: "⚙️",
  },
  {
    title: "QA Checks Automation",
    category: "Automation",
    description:
      "Built workflow automation around QA checks, master data, email notifications and document processing using Microsoft Lists, SharePoint and Power Automate.",
    tags: ["Power Automate", "SharePoint", "Microsoft Lists"],
    icon: "✅",
  },
  {
    title: "Bid Management System",
    category: "Power Platform",
    description:
      "Contributed to a business workflow system focused on structured data capture, task management and automation.",
    tags: ["Power Apps", "Power Automate", "Workflow"],
    icon: "📊",
  },
  {
    title: "TAT Assignment Automation",
    category: "Automation",
    description:
      "Implemented rules for assigning turnaround times based on plan type, status transitions, working hours and business-day calculations.",
    tags: ["Zapier", "JavaScript", "Business Rules"],
    icon: "🚀",
  },
];

const timeline = [
  {
    year: "2026 — Present",
    role: "Automation & SaaS Specialist",
    company: "VBP",
    text:
      "Designing, developing and administering SaaS and business automation solutions using Power Apps, Power Automate, Zapier, Shopify, Knack and JavaScript. Focused on workflow automation, application development, system integration and improving operational processes.",
  },
  {
    year: "2024 — 2025",
    role: "Database Administrator",
    company: "VBP",
    text:
      "Managed and maintained business databases and application data, supporting Knack-based systems, data integrity, performance optimization, reporting and database-related troubleshooting.",
  },
  {
    year: "2020 — 2023",
    role: "Software Developer",
    company: "Talleco / JobTarget PH",
    text:
      "Worked on software development projects and application solutions, contributing to application development, troubleshooting and system improvements.",
  },
  {
    year: "2021 — 2022",
    role: "Mobile Developer",
    company: "Mlhuillier Financial Services",
    text:
      "Worked on mobile application development and supporting technical solutions.",
  },
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [activeSkill, setActiveSkill] = useState("All");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);

    window.addEventListener("scroll", onScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const filteredProjects = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter]
  );

  const filteredSkills = useMemo(
    () =>
      activeSkill === "All"
        ? skills
        : skills.filter((skill) => skill.group === activeSkill),
    [activeSkill]
  );

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  const email = "jeromeburce44@gmail.com";
  const phone = "09929171694";

  return (
    <div className={dark ? "app dark" : "app light"}>
      <header>
        <button className="brand" onClick={() => goTo("home")}>
          <span>JB</span>
          Jerome.
        </button>

        <button
          className="menu-button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["home", "about", "skills", "projects", "experience", "contact"].map(
            (item) => (
              <button key={item} onClick={() => goTo(item)}>
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            )
          )}

        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero section">
          <div className="hero-copy reveal">
            <div className="eyebrow">
              <span className="pulse"></span>
              Available for exciting projects
            </div>

            <h1>
              I build{" "}
              <span className="gradient-text">
                apps, automations
              </span>
              <br />
              and systems that work.
            </h1>

            <p className="hero-sub">
              Developer and Automation & Applications Specialist focused on
              Power Platform, JavaScript, databases, workflow automation and
              practical business solutions.
            </p>

            <div className="hero-actions">
              <button
                className="primary-btn"
                onClick={() => goTo("projects")}
              >
                View my work <span>↗</span>
              </button>

              <button
                className="secondary-btn"
                onClick={() => goTo("contact")}
              >
                Let's connect
              </button>
            </div>

            <div className="mini-stats">
              <div>
                <strong>Power Platform</strong>
                <span>Apps + Automation</span>
              </div>

              <div>
                <strong>Full-stack</strong>
                <span>JS + APIs + DB</span>
              </div>

              <div>
                <strong>Business-first</strong>
                <span>Workflow solutions</span>
              </div>
            </div>
          </div>

          <div className="hero-card-wrap reveal">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="code-card">
              <div className="window-bar">
                <span></span>
                <span></span>
                <span></span>
                <small>portfolio.js</small>
              </div>

              <pre>
                <code>
{`const developer = {
  name: "Jerome Burce",
  focus: [
    "Automation",
    "Power Platform",
    "Web Development"
  ],
  stack: "build → automate → improve"
};

● system.ready()`}
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <div className="section-heading reveal">
            <span className="section-number">01</span>

            <div>
              <p>ABOUT ME</p>
              <h2>
                Turning business problems
                <br />
                into working systems.
              </h2>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-text reveal">
              <p>
                I'm Jerome Burce, a developer focused on building
                applications, automations and data-driven workflows that make
                day-to-day operations simpler and more reliable.
              </p>

              <p>
                My work combines low-code platforms with traditional
                development: Power Apps and Power Automate for business
                applications, JavaScript/React/Node.js for custom solutions,
                and MySQL/AWS RDS for data.
              </p>

              <p>
                I enjoy taking a messy manual process, understanding the
                rules, and turning it into a clean, repeatable workflow.
              </p>

              <div className="cert-card">
                <span className="cert-icon">✓</span>

                <div>
                  <strong>Microsoft Certified</strong>
                  <span>
                    PL-900 — Power Platform Fundamentals
                  </span>
                </div>
              </div>
            </div>

            <div className="principles reveal">
              {[
                [
                  "01",
                  "Understand",
                  "Map the process and identify the real problem.",
                ],
                [
                  "02",
                  "Build",
                  "Create a practical solution using the right tools.",
                ],
                [
                  "03",
                  "Automate",
                  "Remove repetitive work and reduce human error.",
                ],
                [
                  "04",
                  "Improve",
                  "Monitor, optimize and keep the system maintainable.",
                ],
              ].map(([number, title, description]) => (
                <div className="principle" key={number}>
                  <span>{number}</span>

                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section skills">
          <div className="section-heading reveal">
            <span className="section-number">02</span>

            <div>
              <p>TECHNICAL SKILLS</p>
              <h2>Tools I use to build.</h2>
            </div>
          </div>

          <div className="filter-row reveal">
            {[
              "All",
              "Power Platform",
              "Automation",
              "Development",
              "Databases",
              "Apps & Databases",
              "E-commerce",
              "APIs",
              "Data & Reporting",
            ].map((group) => (
              <button
                className={
                  activeSkill === group
                    ? "filter active"
                    : "filter"
                }
                key={group}
                onClick={() => setActiveSkill(group)}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="skills-grid reveal">
            {filteredSkills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <div className="skill-top">
                  <strong>{skill.name}</strong>
                  <span>{skill.level}%</span>
                </div>

                <div className="skill-track">
                  <div
                    className="skill-fill"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>

                <small>{skill.group}</small>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section projects">
          <div className="section-heading reveal">
            <span className="section-number">03</span>

            <div>
              <p>SELECTED WORK</p>
              <h2>Projects & solutions.</h2>
            </div>
          </div>

          <div className="filter-row reveal">
            {[
              "All",
              "Automation",
              "Power Platform",
              "Apps & Databases",
              "E-commerce",
            ].map((item) => (
              <button
                className={
                  filter === item ? "filter active" : "filter"
                }
                key={item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <article
                className="project-card reveal"
                key={project.title}
                style={{
                  "--delay": `${index * 60}ms`,
                }}
              >
                <div className="project-icon">
                  {project.icon}
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-arrow">↗</div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section experience">
          <div className="section-heading reveal">
            <span className="section-number">04</span>

            <div>
              <p>EXPERIENCE</p>
              <h2>My professional journey.</h2>
            </div>
          </div>

          <div className="timeline">
            {timeline.map((item) => (
              <div
                className="timeline-item reveal"
                key={item.year}
              >
                <div className="timeline-dot"></div>

                <div className="timeline-date">
                  {item.year}
                </div>

                <div className="timeline-content">
                  <h3>{item.role}</h3>
                  <strong>{item.company}</strong>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact">
          <div className="contact-card reveal">
            <div>
              <span className="section-number">05</span>

              <p className="contact-label">
                LET'S WORK TOGETHER
              </p>

              <h2>
                Have a process
                <br />
                worth automating?
              </h2>

              <p className="contact-copy">
                Let's talk about your application, automation or
                development project.
              </p>
            </div>

            <div className="contact-actions">
              <a
                className="primary-btn"
                href={`mailto:${email}`}
              >
                Email me <span>↗</span>
              </a>

              <button
                className="secondary-btn"
                onClick={() =>
                  navigator.clipboard?.writeText(email)
                }
              >
                Copy email
              </button>

              <div className="contact-details">
                <a href={`mailto:${email}`}>
                  {email}
                </a>

                <a href={`tel:${phone}`}>
                  {phone}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>
          © {new Date().getFullYear()} Jerome Burce
        </span>

        <span>
          Developer · Automation · Applications
        </span>

        <button onClick={() => goTo("home")}>
          Back to top ↑
        </button>
      </footer>

      {showTop && (
        <button
          className="floating-top"
          onClick={() => goTo("home")}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
