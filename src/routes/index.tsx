import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {

  const handleClick = (page: string) => {
    const section = document.getElementById(page.toLowerCase() + 'Section')

    if (page == 'Home') {
      scrollTo({ top: 0, behavior: 'smooth' })
    } else if (page == 'About') {
      section.scrollIntoView({ behavior: 'smooth' })
    } else if (page == 'Resume') {
      section.scrollIntoView({ behavior: 'smooth' })
    } else if (page == 'Projects') {
      section.scrollIntoView({ behavior: 'smooth' })
    } else if (page == 'Skills') {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>

      <div className = "menuDiv">
        <button onClick={() => handleClick('Home')}>Home</button> <br />
        <button onClick={() => handleClick('About')}>About Me</button> <br />
        <button onClick={() => handleClick('Skills')}>Skills</button> <br />
        <button onClick={() => handleClick('Resume')}>Resume</button> <br />
        <button onClick={() => handleClick('Projects')}>Projects</button>
      </div>

      <section id="homeSection">
      <div className = "homeDiv">
        <div>
            <br />
              <p>Hello and welcome to:</p>
              <h1>Porter Gramling's Homepage</h1>
            
        </div>
      </div>
      </section>

      <section id="aboutSection">
      <div className = "homeDiv">
          <div className = "contentDiv">
              <h1>About Me</h1>
              <p className = "aboutText">
                  Hello! My name is Porter Gramling, and I am a Computer Science student at the University of Central Florida.
                  
              </p>
          </div>
      </div>
      </section>

      <section id="skillsSection">
      <div className = "homeDiv">
          <div className = "altContentDiv">
              <h1>Skills</h1>
              <p className = "aboutText">
                  Here are some of the skills I've developed::
              </p>
          </div>
      </div>
      </section>

      <section id="resumeSection">
      <div className = "homeDiv">
          <div className = "contentDiv">
              <h1>Resume</h1>
              <p className = "aboutText">
                  If the resume to the right does not function please click the link below to access my resume: <br /> <br /> <a href="https://www.youtube.com/watch?v=OzbEw0axqEQ&list=LL&index=8">My Resume</a>
              </p>
          </div>
      </div>
      </section>

      <section id="projectsSection">
      <div className = "homeDiv">
          <div className = "altContentDiv">
              <h1>Projects</h1>
              <p className = "aboutText">
                  Here are some of the projects I've worked on:
              </p>
          </div>
      </div>
      </section>
    </>
  )
}

