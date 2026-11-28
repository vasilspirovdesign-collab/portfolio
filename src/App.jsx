import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { t } from './theme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectCard from './components/ProjectCard'
import MobileModal from './components/MobileModal'
import { PROJECTS, FEATURED } from './data/projects'

const ProjectsPage      = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const HederaPage        = lazy(() => import('./pages/HederaPage'))
const CarbonChainPage   = lazy(() => import('./pages/CarbonChainPage'))
const OpusAIPage        = lazy(() => import('./pages/OpusAIPage'))
const AbuDhabiPage      = lazy(() => import('./pages/AbuDhabiPage'))
const BinomialPage      = lazy(() => import('./pages/BinomialPage'))
const MetawinPage       = lazy(() => import('./pages/MetawinPage'))
const LimechainDSPage   = lazy(() => import('./pages/LimechainDSPage'))
const IsogonalPage      = lazy(() => import('./pages/IsogonalPage'))
const HederaMultiSigPage = lazy(() => import('./pages/HederaMultiSigPage'))
const PayooPage         = lazy(() => import('./pages/PayooPage'))
const HarmonyPage       = lazy(() => import('./pages/HarmonyPage'))
const AboutPage         = lazy(() => import('./pages/AboutPage'))
const WorkflowPage      = lazy(() => import('./pages/WorkflowPage'))

function parseHash() {
  const hash = window.location.hash.slice(1)
  if (!hash || hash === 'home') return { page: 'home', selectedProject: null }
  if (hash === 'projects') return { page: 'projects', selectedProject: null }
  if (hash === 'about') return { page: 'about-me', selectedProject: null }
  if (hash === 'workflow') return { page: 'workflow', selectedProject: null }
  if (hash.startsWith('project/')) return { page: 'project-detail', selectedProject: decodeURIComponent(hash.slice(8)) }
  return { page: 'home', selectedProject: null }
}

function toHash(page, selectedProject) {
  if (page === 'projects') return '#projects'
  if (page === 'about-me') return '#about'
  if (page === 'workflow') return '#workflow'
  if (page === 'project-detail' && selectedProject) return `#project/${encodeURIComponent(selectedProject)}`
  return '#home'
}

export default function App() {
  const initial = parseHash()
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const [page, setPage] = useState(initial.page)
  const [selectedProject, setSelectedProject] = useState(initial.selectedProject)
  const [aboutInitialTab, setAboutInitialTab] = useState(undefined)
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
  const isMount = useRef(true)

  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const featuredProjects = windowWidth > 1920
    ? [...PROJECTS, { empty: true }]
    : FEATURED

  const [visitedProjects, setVisitedProjects] = useState(new Set())

  const openProject = (title) => {
    setSelectedProject(title)
    setPage('project-detail')
  }

  useEffect(() => {
    const handler = (e) => setVisitedProjects(prev => new Set([...prev, e.detail.title]))
    window.addEventListener('project-read', handler)
    return () => window.removeEventListener('project-read', handler)
  }, [])

  const toggle = () => setDark((d) => {
    const next = !d
    localStorage.setItem('theme', next ? 'dark' : 'light')
    return next
  })

  useEffect(() => {
    const newHash = toHash(page, selectedProject)
    if (isMount.current) {
      history.replaceState(null, '', newHash)
      isMount.current = false
    } else {
      history.pushState(null, '', newHash)
    }
  }, [page, selectedProject])

  useEffect(() => {
    const onPop = () => {
      const { page, selectedProject } = parseHash()
      setPage(page)
      setSelectedProject(selectedProject)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (page === 'home') document.title = 'Vasil Spirov - Portfolio'
  }, [page])

  const sharedProps = { dark, onToggle: toggle }

  if (page === 'about-me') {
    return <><MobileModal /><Suspense fallback={null}><AboutPage {...sharedProps} onBack={() => setPage('home')} initialTab={aboutInitialTab} /></Suspense></>
  }

  if (page === 'workflow') {
    return <><MobileModal /><Suspense fallback={null}><WorkflowPage {...sharedProps} onBack={() => setPage('home')} /></Suspense></>
  }

  if (page === 'project-detail') {
    const backToProjects = { onHome: () => setPage('home'), onBack: () => setPage('projects') }
    let PageComponent = ProjectDetailPage
    let extra = { project: selectedProject }

    if (selectedProject === 'Hedera Transaction Tool') PageComponent = HederaPage
    else if (selectedProject === 'Rowan Carbon Chain') PageComponent = CarbonChainPage
    else if (selectedProject === 'Opus Edu AI') { PageComponent = OpusAIPage; extra = { onOpenProject: openProject } }
    else if (selectedProject === 'Metawin') PageComponent = MetawinPage
    else if (selectedProject === 'Binomial') PageComponent = BinomialPage
    else if (selectedProject === 'LimeCN Web3 Design System') PageComponent = LimechainDSPage
    else if (selectedProject === 'Explore Abu Dhabi') PageComponent = AbuDhabiPage
    else if (selectedProject === 'Hedera MultiSig') PageComponent = HederaMultiSigPage
    else if (selectedProject === 'ISO-Q Investment Platform') PageComponent = IsogonalPage
    else if (selectedProject === 'Payoo WL Prototype') PageComponent = PayooPage
    else if (selectedProject === 'Harmony Design System') PageComponent = HarmonyPage

    return (
      <><MobileModal /><Suspense fallback={null}>
        <PageComponent {...sharedProps} {...backToProjects} {...extra} />
      </Suspense></>
    )
  }

  if (page === 'projects') {
    return (
      <><MobileModal /><Suspense fallback={null}><ProjectsPage
        {...sharedProps}
        onBack={() => setPage('home')}
        onOpenProject={openProject}
        visitedProjects={visitedProjects}
      /></Suspense></>
    )
  }

  return (
    <><MobileModal />
    <div className="page-enter" style={{ minHeight: '100vh', backgroundColor: t(dark, 'bg'), transition: 'background-color 0.3s' }}>
      <svg width="0" height="0" style={{ position: 'absolute', overflow: 'hidden', pointerEvents: 'none' }} aria-hidden="true">
        <defs>
          <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#63CAFF" />
            <stop offset="100%" stopColor="#1A5AFF" />
          </linearGradient>
        </defs>
      </svg>
      <Navbar dark={dark} onToggle={toggle} onNavigate={setPage} page={page} />

      <main style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '30px', maxWidth: '1920px', margin: '0 auto', width: '100%' }}>
        <Hero onGoResume={() => { setAboutInitialTab('Resume'); setPage('about-me') }} />

        <section>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h2 style={{
              margin: 0, fontFamily: "Bitter, Georgia, serif", fontSize: '18px', fontWeight: 400, lineHeight: '28px', letterSpacing: '0px', color: t(dark, 'muted'), whiteSpace: 'nowrap',
              overflow: 'hidden', textOverflow: 'ellipsis', transition: 'color 0.3s',
            }}>
              Projects I&apos;m Proud Of
            </h2>
            <button
              onClick={() => setPage('projects')}
              style={{
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                fontFamily: "Bitter, Georgia, serif", fontSize: '18px', fontWeight: 400,
                lineHeight: '28px', color: '#005AFF', whiteSpace: 'nowrap', flexShrink: 0,
              }}
            >
              See all
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 340px)', gap: '24px', width: '100%' }}>
            {featuredProjects.map((project, i) => (
              <ProjectCard
                key={i}
                dark={dark}
                title={project.title}
                description={project.description}
                empty={project.empty}
                visited={project.empty ? false : visitedProjects.has(project.title)}
                onClick={project.empty ? undefined : () => openProject(project.title)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
    </>
  )
}
