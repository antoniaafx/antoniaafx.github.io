import { useParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import Section from '../components/Section'
import Button from '../components/Button'
import Estonia1944CaseStudy from '../components/CaseStudy/estonia-1944/Estonia1944CaseStudy'
import KegAndBarrelCaseStudy from '../components/CaseStudy/keg-and-barrel/KegAndBarrelCaseStudy'
import MolosWasteCaseStudy from '../components/CaseStudy/molos-waste/MolosWasteCaseStudy'
import VirtualCoachCaseStudy from '../components/CaseStudy/virtual-coach/VirtualCoachCaseStudy'
import projects from '../data/projects'

// Every published case study gets its own dedicated component reading its
// own data file (src/data/kegAndBarrel.js, src/data/virtualCoach.js) —
// neither project's story fits a single generic overview/research/process/
// uiDesign/results/reflection template, so there's no shared case-study
// renderer to reuse. Adding a project's full case study means adding it
// here, not filling in more fields on the projects.js entry.
const CASE_STUDIES = {
  'estonia-1944': Estonia1944CaseStudy,
  'keg-and-barrel': KegAndBarrelCaseStudy,
  'molos-waste': MolosWasteCaseStudy,
  'virtual-coach': VirtualCoachCaseStudy,
}

function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find((item) => item.id === slug)
  const CaseStudyComponent = CASE_STUDIES[slug]

  if (CaseStudyComponent) {
    return (
      <>
        <PageMeta title={project.title} description={project.description} path={`/projects/${project.id}`} />
        <CaseStudyComponent project={project} />
      </>
    )
  }

  // Show a placeholder for projects whose case study is still in progress.
  return (
    <Section spacing="hero">
      <PageMeta
        title="Case Study"
        description="This case study isn't published yet."
        path={`/projects/${slug}`}
        noindex
      />
      <div className="mx-auto max-w-xl text-center">
        <p className="type-label text-accent-dark">Case study</p>
        <h1 className="mt-4 type-page-title">This case study isn't published yet.</h1>
        <p className="mt-4 type-lead">Check back soon, or explore the rest of the work.</p>
        <div className="mt-8 flex justify-center">
          <Button to="/#work" variant="primary">
            Back to work
          </Button>
        </div>
      </div>
    </Section>
  )
}

export default CaseStudy
