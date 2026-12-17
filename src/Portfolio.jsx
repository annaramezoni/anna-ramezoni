import "./Portfolio.css";
import annaPhoto from "./assets/Anna-portfolio.jpg";
import annaAvatar from "./assets/my-avatar-without-background.png";

export default function Portfolio() {
  return (
    <div className="page">
      <nav className="topbar">
        <div className="brand">
          <img className="avatar" src={annaAvatar} alt="" />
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
            <a href="#skills">Skills</a>
          </li>
          <li className="navbar_items">
            <a href="#education">Education</a>
          </li>
          <li className="navbar_items">
            <a
              aria-label="Download Anna's CV"
              href="./assets/Anna_Ramezoni_CV.pdf"
              download="Anna_Ramezoni_CV.pdf"
            >
              Resume
            </a>
          </li>
          <li className="navbar_items">
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <main className="hero">
        <section className="profile">
          <img src={annaPhoto} alt="Portrait of Anna Ramezoni" />
        </section>

        <section className="story">
          <p>
            Hi! I'm a <strong>Junior Full Stack Developer</strong> 👩‍💻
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
        </section>
        <section className="projects">
          <a
            className="card"
            href="https://github.com/annaramezoni/Mission-4-Insurance-Recommendation-Application-using-Generative-AI"
          >
            <span className="badge">View on GitHub</span>
            <span className="card-art" aria-hidden="true">
              &lt;AI /&gt;
            </span>
            <span className="card-title">
              AI Car Insurance Recommendation App
              <br />
              <small>React, Node.js, Express and Gemini</small>
            </span>
          </a>

          <p className="muted">
            You can also find me on{" "}
            <a className="link" href="https://linkedin.com/in/YOUR-PROFILE">
              LinkedIn
            </a>
            .
          </p>
          <p>
            See all my code on{" "}
            <a className="link" href="https://github.com/annaramezoni">
              GitHub
            </a>{" "}
            ⟶
          </p>
        </section>
      </main>
    </div>
  );
}
