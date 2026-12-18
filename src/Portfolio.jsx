import "./Portfolio.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import annaPhoto from "./assets/Anna-portfolio.jpg";
import annaAvatar from "./assets/my-avatar-without-background.png";
import insuranceImg from "./assets/AI-insurance-assistant.png";
import stationImg from "./assets/Station-locator.png";
import missionReadyLogo from "./assets/Mission-Ready.png";
import ufrnLogo from "./assets/UFRN-logo.png";
import { useState } from "react";

const projects = [
  {
    title: "AI Car Insurance Recommendation App",
    tech: "React, Node.js, Express and Gemini",
    image: insuranceImg,
    link: "https://github.com/annaramezoni/Mission-4-Insurance-Recommendation-Application-using-Generative-AI",
  },
  {
    title: "Station Locator",
    tech: "React, Node.js, MongoDB, CSS Modules and React Leaflet",
    image: stationImg,
    link: "https://github.com/annaramezoni/Mission-5-phase-2",
  },
];

const skillGroups = [
  {
    name: "Front end",
    skills: [
      ["HTML", "fa-brands fa-html5"],
      ["CSS", "fa-brands fa-css3-alt"],
      ["JavaScript", "fa-brands fa-js"],
      ["React", "fa-brands fa-react"],
    ],
  },
  {
    name: "Back end and data",
    skills: [
      ["Node.js", "fa-brands fa-node-js"],
      ["Express", "fa-solid fa-server"],
      ["MongoDB", "fa-solid fa-leaf"],
      ["MySQL", "fa-solid fa-database"],
    ],
  },
  {
    name: "Tools and ways of working",
    skills: [
      ["Git", "fa-brands fa-git-alt"],
      ["GitHub", "fa-brands fa-github"],
      ["Jira", "fa-brands fa-jira"],
      ["VS Code", "fa-solid fa-code"],
      ["Agile / Scrum", "fa-solid fa-arrows-rotate"],
    ],
  },
];
const education = [
  {
    school: "Mission Ready",
    course: "Full Stack Developer Diploma",
    dates: "Jul 2026 – present",
    logo: missionReadyLogo,
  },
  {
    school: "Universidade Federal do Rio Grande do Norte",
    course: "Bachelor's degree in French Letters",
    dates: "2014 – 2017",
    logo: ufrnLogo,
  },
];

export default function Portfolio() {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  const move = (step) =>
    setIndex((i) => (i + step + projects.length) % projects.length);

  return (
    <div>
      <nav className="navbar">
        <div className="brand">
          <a className="logo" href="#">
            Anna
            <br />
            <span>Ramezoni</span>
          </a>
        </div>
        <ul className="navbar_list">
          <li className="navbar_items">
            <a href="#about">About</a>
          </li>
          <li className="navbar_items">
            <a href="#projects">Projects</a>
          </li>
          <li className="navbar_items">
            <a href="#skills">Skills</a>
          </li>
          <li className="navbar_items">
            <a href="#education">Education</a>
          </li>
          <li className="navbar_items">
            <a
              aria-label="Download Anna's CV"
              href="./assets/Anna_Ramezoni_CV.pdf"
              download="Anna_Ramezoni_CV.pdf">
              Resume
            </a>
          </li>
          <li className="navbar_items">
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
      <main>
        {/* ========== Banner ========== */}
        <section className="banner">
          {/* <img className="avatar" src={annaAvatar} alt="Anna's avatar" /> */}
          {/* <h1>Anna Ramezoni</h1>
          <p>
            <strong>Junior Full Stack Developer</strong> 👩‍💻
          </p> */}
        </section>

        <div className="hero" id="about">
          {/* ========== Profile ========== */}
          <section className="profile">
            <img src={annaPhoto} alt="Portrait of Anna Ramezoni" />
          </section>

          <section className="story">
            <h1>Anna Ramezoni</h1>
            <p>
              <strong>Junior Full Stack Developer</strong> 👩‍💻
            </p>
            <p>
              I've worked as <span className="green">a teacher in Brazil</span>{" "}
              and in{" "}
              <span className="green">
                kiwifruit supervisory and research roles in New Zealand
              </span>
              .
            </p>

            <p>
              Today, I'm building <strong>my career as a developer 🚀</strong>,
            </p>
            <div className="social-media">
              <a
                className="social-button"
                href="https://linkedin.com/in/anna-ramezoni"
                target="_blank"
                rel="noreferrer">
                <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
                LinkedIn
              </a>
              <a
                className="social-button"
                href="https://github.com/annaramezoni"
                target="_blank"
                rel="noreferrer">
                <i className="fa-brands fa-github" aria-hidden="true"></i>
                GitHub
              </a>
            </div>
          </section>
        </div>
        {/* ========== Projects ========== */}
        <section className="section-container" id="projects">
          <h2 className="section-title">Projects</h2>
          <div className="section-content">
            <div className="carousel">
              <div className="slide">
                <a className="card" href={project.link}>
                  <img src={project.image} alt="" />
                  <span className="badge">View on GitHub</span>
                  <span className="card-title">
                    {project.title}
                    <br />
                    <small>{project.tech}</small>
                  </span>
                </a>

                <button
                  className="arrow prev"
                  onClick={() => move(-1)}
                  aria-label="Previous project">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <button
                  className="arrow next"
                  onClick={() => move(1)}
                  aria-label="Next project">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div className="controls">
                {projects.map((p, i) => (
                  <button
                    key={p.title}
                    className={i === index ? "dot active" : "dot"}
                    onClick={() => setIndex(i)}
                    aria-label={`Show ${p.title}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="muted">
            See all my code on{" "}
            <a className="link" href="https://github.com/annaramezoni">
              GitHub
            </a>{" "}
            ⟶
          </p>
          <p className="muted">
            You can also find me on{" "}
            <a className="link" href="https://linkedin.com/in/anna-ramezoni/">
              LinkedIn
            </a>
            .
          </p>
        </section>
        {/* ========== Skills ========== */}
        <section className="section-container" id="skills">
          <h2 className="section-title">Skills</h2>
          <div className="section-content">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.name}>
                <h3>{group.name}</h3>
                <ul className="skills-list">
                  {group.skills.map(([label, icon]) => (
                    <li className="skills-item" key={label}>
                      <i className={`${icon} fa-3x`} aria-hidden="true"></i>
                      <p>{label}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        {/* ========== Education ========== */}
        <section className="section-container" id="education">
          <h2 className="section-title">Education</h2>
          <div className="section-content education-list">
            {education.map((item) => (
              <article className="education-card" key={item.school}>
                <img src={item.logo} alt="" />
                <h3>{item.school}</h3>
                <p>{item.course}</p>
                <p className="muted">{item.dates}</p>
              </article>
            ))}
          </div>
        </section>
        {/* ========== Contact ========== */}
        <section className="section-container" id="contact">
          <h2 className="section-title">Contact</h2>
          <form
            className="section-content contact-form"
            action="https://formspree.io/f/xaejenwd"
            method="POST">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Type your message here"
              required
            />

            <button type="submit">Send message</button>
          </form>
        </section>
      </main>
    </div>
  );
}
