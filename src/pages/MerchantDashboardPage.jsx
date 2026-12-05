import { useState, useEffect } from 'react'
import { t } from '../theme'
import { bodyText, heading } from '../styles'
import PageLayout from '../components/PageLayout'

const PROJECT = 'Merchant Dashboard'

const TABS = [
  'Introduction',
]

export default function MerchantDashboardPage({ dark, onBack, onHome, onToggle }) {
  const [activeTab, setActiveTab] = useState('Introduction')
  useEffect(() => { document.title = `${PROJECT} - Vasil Spirov` }, [])

  const textPrimary = t(dark, 'text')

  return (
    <PageLayout
      dark={dark}
      onToggle={onToggle}
      onHome={onHome || onBack}
      crumbs={[{ label: 'Projects', onClick: onBack }, { label: PROJECT }]}
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >

      {activeTab === 'Introduction' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '26px', maxWidth: '694px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h1 style={{ margin: 0, ...heading, color: textPrimary }}>Merchant Dashboard: configuration, one tap away</h1>
            <p style={{ margin: 0, ...bodyText, color: textPrimary }}>Role: Lead UX Designer · Ingenico · Merchant Dashboard phase 2 · APEX on AXIUM Android terminals</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              "The Merchant Dashboard is the home screen of APEX, the payment app on Ingenico AXIUM terminals. It is part of a wider initiative to fix the usability problems customers kept raising. Phase 2 moved settings out of the old menus inside APEX and into the Merchant Settings Hub, a separate app, opened from the settings gear on the dashboard.",
              "The hub brings together settings that live in APEX, in Android and in remote terminal management. This phase was about the seam between the two apps: one tap in, the right screen, the right level of access, and a clean way back to taking payments.",
            ].map((para, i) => (
              <p key={i} style={{ margin: 0, ...bodyText, color: textPrimary }}>{para}</p>
            ))}
          </div>
        </div>
      )}

    </PageLayout>
  )
}
