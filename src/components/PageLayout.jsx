import { useState, useEffect, useCallback, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { t } from '../theme'
import { navLabel } from '../styles'
import InnerHeader from './InnerHeader'
import SidebarNav from './SidebarNav'

function NavButton({ dark, onClick, icon, label, align }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '0 16px', height: '48px', borderRadius: '8px',
        border: `1px solid ${t(dark, 'border')}`,
        background: hovered ? t(dark, 'border') : 'transparent',
        cursor: 'pointer', flexDirection: align === 'right' ? 'row-reverse' : 'row',
        transition: 'background 250ms cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      {icon}
      <span style={{ ...navLabel, color: t(dark, 'text'), fontSize: '16px' }}>{label}</span>
    </button>
  )
}

export default function PageLayout({ dark, onToggle, onHome, crumbs, tabs, activeTab, onTabChange, mainStyle, children }) {
  const [completedTabs, setCompletedTabs] = useState(new Set())
  const hasMarkedVisited = useRef(false)

  const markCompleted = useCallback(() => {
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80
    if (atBottom) {
      setCompletedTabs(prev => {
        if (prev.has(activeTab)) return prev
        return new Set([...prev, activeTab])
      })
    }
  }, [activeTab])

  useEffect(() => {
    if (completedTabs.size > 0 && !hasMarkedVisited.current) {
      hasMarkedVisited.current = true
      const projectTitle = crumbs?.[crumbs.length - 1]?.label
      if (projectTitle) {
        window.dispatchEvent(new CustomEvent('project-read', { detail: { title: projectTitle } }))
      }
    }
  }, [completedTabs.size, crumbs])

  useEffect(() => {
    window.addEventListener('scroll', markCompleted, { passive: true })
    // also check on mount in case content is short
    markCompleted()
    return () => window.removeEventListener('scroll', markCompleted)
  }, [markCompleted])

  // re-check after tab switch (content height changes)
  useEffect(() => {
    const id = setTimeout(markCompleted, 50)
    return () => clearTimeout(id)
  }, [activeTab, markCompleted])

  return (
    <div className="transition-colors duration-300" style={{ minHeight: '100vh', backgroundColor: t(dark, 'bg'), fontFamily: "Bitter, Georgia, serif" }}>
      <InnerHeader dark={dark} onToggle={onToggle} onHome={onHome} crumbs={crumbs} />
      <div style={{ display: 'flex', maxWidth: '1920px', margin: '0 auto', width: '100%' }}>
        <SidebarNav dark={dark} tabs={tabs} activeTab={activeTab} onTabChange={(tab) => { window.scrollTo({ top: 0, behavior: 'smooth' }); onTabChange?.(tab) }} completedTabs={completedTabs} />
        <main
          id="main-content"
          className="page-enter"
          style={{ flex: 1, padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-start', gap: '24px', minHeight: 'calc(100vh - 64px)', ...mainStyle }}
        >
          <div key={activeTab} className="tab-enter" style={{ display: 'contents' }}>
            {children}
          </div>
          {(() => {
            const plainTabs = tabs.filter(t => typeof t === 'string')
            const idx = plainTabs.indexOf(activeTab)
            const prev = idx > 0 ? plainTabs[idx - 1] : null
            const next = idx < plainTabs.length - 1 ? plainTabs[idx + 1] : null
            if (!prev && !next) return null
            const navigate = (tab) => { window.scrollTo({ top: 0, behavior: 'smooth' }); onTabChange?.(tab) }
            return (
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: '694px', paddingTop: '24px', marginTop: 'auto' }}>
                {prev
                  ? <NavButton dark={dark} onClick={() => navigate(prev)} icon={<ChevronLeft size={18} strokeWidth={1.75} color={t(dark, 'text')} />} label={prev} align="left" />
                  : <div />}
                {next
                  ? <NavButton dark={dark} onClick={() => navigate(next)} icon={<ChevronRight size={18} strokeWidth={1.75} color={t(dark, 'text')} />} label={next} align="right" />
                  : <div />}
              </div>
            )
          })()}
        </main>
      </div>
    </div>
  )
}
