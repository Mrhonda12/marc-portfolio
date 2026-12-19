import { projects } from '../../data/projects'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

// Spotlight existing work with a lab report, live training, or hands-on analysis.
const cybersecurityHighlights = [8, 7, 6]
const featuredProjects = cybersecurityHighlights.map(id => projects.find(project => project.id === id))
const otherProjects = projects.filter(project => !cybersecurityHighlights.includes(project.id))

function ProjectGrid({ items }) {
  return (
    <div className={styles.grid}>
      {items.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          delay={Math.min((i % 3) * 0.08, 0.24)}
        />
      ))}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">

        <div className={`reveal ${styles.header}`}>
          <p className="sec-tag">// 01 — Projects</p>
          <h2 className="sec-title">Mission Log</h2>
          <p className="sec-sub">Hands-on cybersecurity work, plus the websites and games I've built.</p>
        </div>

        <section className={styles.group} aria-labelledby="cybersecurity-projects-heading">
          <h3 id="cybersecurity-projects-heading" className={styles.groupHeading}>Cybersecurity Highlights</h3>
          <ProjectGrid items={featuredProjects} />
        </section>

        <section className={styles.group} aria-labelledby="other-projects-heading">
          <h3 id="other-projects-heading" className={styles.groupHeading}>Other Projects</h3>
          <ProjectGrid items={otherProjects} />
        </section>

      </div>
    </section>
  )
}
