import { useState, useEffect } from 'react'
import { t } from '../theme'
import InnerHeader from '../components/InnerHeader'
import ProjectCard from '../components/ProjectCard'
import { PROJECTS } from '../data/projects'

const TABS = { all: 'All', payments: 'Payments', defi: 'DeFi' }

export default function ProjectsPage({ dark, onBack, onToggle, onOpenProject, visitedProjects = new Set() }) {
  const [activeTab, setActiveTab] = useState('all')
  useEffect(() => { document.title = 'Projects - Vasil Spirov' }, [])

  const filtered = activeTab === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === activeTab)
  const textActive = dark ? '#ffffff' : '#171717'
  const textMuted = t(dark, 'muted')

  return (
    <div className="page-enter transition-colors duration-300" style={{ minHeight: '100vh', backgroundColor: t(dark, 'bg') }}>
      <InnerHeader dark={dark} onToggle={onToggle} onHome={onBack} crumbs={[{ label: 'Projects' }]} />
      <main id="main-content" style={{ padding: '30px', maxWidth: '1920px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px', justifyContent: 'center' }}>
          {Object.entries(TABS).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer', padding: '0 0 8px 0',
                fontFamily: "Bitter, Georgia, serif", fontSize: '16px', fontWeight: activeTab === key ? 700 : 400,
                color: activeTab === key ? textActive : textMuted,
                borderBottom: activeTab === key ? `2px solid ${textActive}` : '2px solid transparent',
                transition: 'color 200ms, border-color 200ms',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {filtered.map((project, i) => (
            <ProjectCard
              key={i}
              dark={dark}
              title={project.title}
              description={project.description}
              visited={visitedProjects.has(project.title)}
              onClick={() => onOpenProject?.(project.title)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
