import { motion, useReducedMotion } from 'framer-motion'
import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'
import { fadeInUp, staggerContainer, revealOnce } from '../lib/motion'
import projects from '../data/projects'

// The homepage and Projects page share the same cards and grid.
function ProjectsGrid({ headingLevel = 'h2', titleStyle = 'type-section-title', onDark = false, showSubtitle = true }) {
  const shouldReduceMotion = useReducedMotion()
  const introMotion = shouldReduceMotion ? {} : { initial: 'hidden', animate: 'visible', variants: fadeInUp }

  return (
    <>
      <motion.div {...introMotion}>
        <SectionTitle
          as={headingLevel}
          titleStyle={titleStyle}
          title="Projects"
          subtitle={
            showSubtitle
              ? 'A working record of how I approach a problem — research, structure, and interface design, from first questions to shipped product. Not a gallery of finished screens, but the explorations behind them.'
              : undefined
          }
          onDark={onDark}
        />
      </motion.div>
      <motion.div
        initial={shouldReduceMotion ? undefined : 'hidden'}
        whileInView={shouldReduceMotion ? undefined : 'visible'}
        viewport={revealOnce}
        variants={shouldReduceMotion ? undefined : staggerContainer(0.1)}
        className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={shouldReduceMotion ? undefined : fadeInUp}>
            <ProjectCard heading={headingLevel === 'h1' ? 'h2' : 'h3'} {...project} />
          </motion.div>
        ))}
      </motion.div>
    </>
  )
}

export default ProjectsGrid
