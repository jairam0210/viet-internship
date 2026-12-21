
import './App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2>My Portfolio</h2>
      <div>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Profile({ name, college, branch }) {
  return (
    <section className="profile" id="home">
      <div>
        <h1>Hello, I'm {name} 👋</h1>
        <h2>Student & Creative Editor</h2>
        <p>{college} | {branch}</p>
        <p>Welcome to my personal portfolio website.</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <h2>About Me</h2>
      <p>
        I am a passionate student interested in video editing,
        image editing and creative content creation.
      </p>
    </section>
  );
}

function Skills() {
  const skills = ['Video Editing', 'Image Editing', 'Creative Design'];

  return (
    <section className="section" id="skills">
      <h2>My Skills</h2>
      <div className="skills">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contact">
      <h2>Contact Me</h2>
      <p>Email: student@example.com</p>
      <p>Thank you for visiting my portfolio!</p>
    </section>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Profile
        name="Jairam"
        college="VIET"
        branch="CSE"
      />
      <About />
      <Skills />
      <Contact />
      <footer>© 2026 My Portfolio</footer>
    </>
  );
}

export default App;
