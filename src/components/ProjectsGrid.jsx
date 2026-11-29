import { motion, useReducedMotion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'
import { fadeInUp, staggerContainer, revealOnce } from '../lib/motion'
import projects from '../data/projects'
import { isProjectVisible } from '../data/projectVisibility'

function ProjectsGrid() {
  const shouldReduceMotion = useReducedMotion()
  const introMotion = shouldReduceMotion ? {} : { initial: 'hidden', animate: 'visible', variants: fadeInUp }

  return (
    <>
      <motion.div {...introMotion}>
        <SectionTitle title="Projects" onDark />
      </motion.div>
      <motion.div
        initial={shouldReduceMotion ? undefined : 'hidden'}
        whileInView={shouldReduceMotion ? undefined : 'visible'}
        viewport={revealOnce}
        variants={shouldReduceMotion ? undefined : staggerContainer(0.1)}
        className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.filter(({ id }) => isProjectVisible(id)).map((project) => (
          <motion.div key={project.id} variants={shouldReduceMotion ? undefined : fadeInUp}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </>
  )
}

export default ProjectsGrid
