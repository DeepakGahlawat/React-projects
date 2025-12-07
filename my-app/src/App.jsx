

import './App.css'

function App() {
  const name = 'Deepak';
  const profession = "Full Stack Developer";
  const projects=[
    {
    title:"Project One",
    description:"This is the first project.",
    link: "#"
   },
    {
    title:"Project Two",
    description:"This is the second project.",
    link: "#" 
   }
  ]
  

  return (
    <div className="App">
      {/* Header Section */}
      <header className="header">
        <h1>{name}</h1>
        <p>{profession}</p>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      {/* About Section */}
      <section id="about" className="about-section">
        <h2>About Me</h2>
        <p>Hello! I'm {name}, a passionate {profession} with experience in building web applications.</p>
      </section>
      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <h2>Projects</h2>
        <div className="projects-list">
          {projects.map((project, index) => (
            <div key={index} className="project-item">
              <h3>{project.title}</h3>
              <h3>{project.description}</h3>
              <a href={project.link}>View Project</a>
            </div>
          ))}
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <h2>Contact Me</h2>
        <p>You can reach me at: <a href="mailto:deepak@example.com">deepak@example.com</a></p>
      </section>
      {/* Footer Section */}
      <footer className="footer">
        <p>&copy; 2024 {name}. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
