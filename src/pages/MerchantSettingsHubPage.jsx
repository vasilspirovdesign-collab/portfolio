import { useState, useEffect } from 'react'
import { t } from '../theme'
import { bodyText, heading, contentBlock, photoCard, photoImg } from '../styles'
import PageLayout from '../components/PageLayout'
import mshIntro from '../assets/msh-intro.png'
import mshRole from '../assets/msh-role.png'
import mshUserFlows from '../assets/msh-user-flows.png'
import mshOutcome from '../assets/msh-outcome.png'

const PROJECT = 'Merchant Settings Hub'

const TABS = [
  'Introduction', 'Challenge', 'My Role', 'Process', 'Key Decisions', 'Solution', 'User Flows', 'Outcome', "Things I've learned..",
]

export default function MerchantSettingsHubPage({ dark, onBack, onHome, onToggle }) {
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
          <div style={photoCard(dark)}>
            <img src={mshIntro} alt="Merchant Settings Hub" style={photoImg} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h1 style={{ margin: 0, ...heading, color: textPrimary }}>Merchant Settings Hub</h1>
            <p style={{ margin: 0, ...bodyText, color: textPrimary }}>Role: Lead UX Designer · Ingenico · Merchant Settings Hub · APEX on AXIUM Android terminals</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              "Merchants on Ingenico AXIUM terminals take payments in APEX. The settings they need around it - from the device and its connection to how APEX itself behaves - live in several places: Android, the terminal's device management layer and APEX. Merchant Settings Hub is a standalone app that brings them into one place, with one look and one way of working, while it talks to each settings platform in the background.",
              "The hub replaces the old settings wheel and settings menu in APEX. The gear on the APEX merchant dashboard now opens the hub, and the hub can also be reached when the terminal runs in semi-integrated mode, driven by the merchant's till.",
              "It is part of a wider UX/UI uplift of APEX that addresses pain points raised by customers in every region.",
            ].map((para, i) => (
              <p key={i} style={{ margin: 0, ...bodyText, color: textPrimary }}>{para}</p>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Challenge' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Challenge</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>Make settings that belong to several systems feel like one simple app, without turning the payment app into a settings tool.</p>
            <p style={{ margin: 0 }}>Settings look like a list of toggles. In practice each one has an owner, a technical path and a reason to exist, and the merchant should see none of that.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Many owners, one experience.</strong> Some settings belong to Android, some to device management, some to APEX. The merchant should not need to know which, or meet a different interface for each.</li>
              <li><strong>Scope not fixed at the start.</strong> Which settings to include and how to group them was still open. Tech and product had to agree on the list, and design had to turn it into menus that are sensible and topical.</li>
              <li><strong>Two ways in.</strong> The hub opens from the APEX merchant dashboard, but it also has to work from semi-integrated mode, where APEX is driven by an external till.</li>
              <li><strong>Technical risk.</strong> The architecture was still being worked out, and some settings might not be reachable from a separate app. The design had to hold up if a setting moved or dropped out.</li>
              <li><strong>Separate app, same family.</strong> The hub is its own app so that APEX can stay the payment app. It still had to look and feel like APEX, not like a second product.</li>
              <li><strong>Respect what is managed remotely.</strong> Settings that providers already control through terminal parameters were out of scope, so the hub could not offer a second, conflicting way to change them.</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'My Role' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>My Role</h2>
          <div style={photoCard(dark)}>
            <img src={mshRole} alt="Information Architecture" style={photoImg} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>Lead UX Designer for Merchant Settings Hub, owning the information architecture and the UX/UI, aligned with APEX, through to the Figma demo.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Settings inventory.</strong> Listed every candidate setting with its owner and its source system, together with tech and product.</li>
              <li><strong>Information architecture.</strong> Grouped the agreed settings into topical menus a merchant can scan.</li>
              <li><strong>Entry points.</strong> Designed how the hub opens from the APEX dashboard and from semi-integrated mode, and how the merchant gets back to payments.</li>
              <li><strong>UI aligned with APEX.</strong> Built the screens from APEX components and styles, so the hub reads as part of the same product.</li>
              <li><strong>Demo prototype.</strong> Built the Figma prototype used to demo the hub once the architecture and design were set.</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'Process' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Process</h2>
          <ol style={{ margin: 0, paddingLeft: '24px', listStyleType: 'decimal', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>Inventory before structure.</strong> I listed each setting with where it lives - Android, device management or APEX - who changes it and how often, and whether providers already control it through parameters. That list set the scope.</li>
            <li><strong>Group by task, not by system.</strong> I sorted settings by what the merchant is trying to do, such as getting online, changing how the terminal looks and sounds, or adjusting payments and receipts, rather than by the system behind them.</li>
            <li><strong>One pattern for every setting.</strong> Every row, toggle, picker and confirmation works the same way, whichever platform it changes underneath.</li>
            <li><strong>Design for what might not work.</strong> Because some settings might not be callable from the hub, I designed states for a setting that is unavailable or managed by the provider, so a gap reads as intended and not as a bug.</li>
            <li><strong>Align with APEX.</strong> I reused APEX components, type and colour so that moving from the dashboard into settings feels like one product.</li>
            <li><strong>Prototype the demo.</strong> Once tech, product and design agreed on the architecture, I built the Figma prototype for the system demo.</li>
          </ol>
        </div>
      )}

      {activeTab === 'Key Decisions' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Key Decisions</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}><strong>The gear becomes a door, not a menu.</strong> Instead of growing a settings menu inside APEX, the gear launches a separate app. APEX stays focused on payments, and settings can grow as their own technical scope.</p>
            <p style={{ margin: 0 }}><strong>Organize by what merchants want to do, not where a setting lives.</strong> A merchant looking for Wi-Fi or volume should find it under a plain topic, never under the name of a system they have not heard of.</p>
            <p style={{ margin: 0 }}><strong>One way to change anything.</strong> The same controls and the same feedback for every setting hide the fact that several platforms sit behind the hub.</p>
            <p style={{ margin: 0 }}><strong>Show what is managed, do not hide it.</strong> Settings that a provider controls are shown as read-only with a short reason, so merchants know why they cannot change them and whom to ask.</p>
            <p style={{ margin: 0 }}><strong>Always one step back to payments.</strong> Settings are a detour from taking payments, especially in semi-integrated mode, so the way back to APEX is always visible.</p>
          </div>
        </div>
      )}

      {activeTab === 'Solution' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Solution</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>Merchant Settings Hub: one app for every setting a merchant changes on the terminal, opened from the APEX gear and styled as part of APEX.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>One home for settings.</strong> A single start screen with topical menus in place of the old settings wheel.</li>
              <li><strong>Consistent controls.</strong> The same patterns for every setting, whether it changes Android, the device or APEX.</li>
              <li><strong>Managed and unavailable states.</strong> Clear read-only states for settings the provider controls or the terminal cannot offer.</li>
              <li><strong>Two entry points.</strong> Opens from the APEX merchant dashboard and from semi-integrated mode.</li>
              <li><strong>Back to APEX.</strong> A clear return to the payment app from anywhere in the hub.</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'User Flows' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>User Flows</h2>
          <div style={photoCard(dark)}>
            <img src={mshUserFlows} alt="Connect the terminal to Wi-Fi" style={photoImg} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Open settings from APEX</h3>
              <p style={{ margin: 0 }}>The merchant taps the gear on the APEX merchant dashboard. The hub opens on its home screen with the topical menus. The merchant changes what they need, then goes back and lands on the dashboard where they started.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Change a setting</h3>
              <p style={{ margin: 0 }}>The merchant opens a topic - for example connection - and picks a setting. The control works the same as every other setting in the hub, the change applies in the background on whichever platform owns it, and the screen confirms that it worked or explains why it did not.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Open from semi-integrated mode</h3>
              <p style={{ margin: 0 }}>The terminal is waiting for the till. The merchant opens the hub from the terminal side, changes a setting and returns to the waiting state, ready for the next payment from the till.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Meet a managed setting</h3>
              <p style={{ margin: 0 }}>The merchant opens a setting the provider controls. It shows the current value as read-only, with a short note that the provider manages it.</p>
            </div>

          </div>
        </div>
      )}

      {activeTab === 'Outcome' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Outcome</h2>
          <div style={photoCard(dark)}>
            <img src={mshOutcome} alt="One look for every setting" style={photoImg} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>The hub was defined as a baseline feature of the APEX UX/UI uplift, aimed at customer pain points around settings in every region. It gives merchants one place for settings instead of several, and it gives providers a standard settings experience in place of custom settings projects.</p>
            <p style={{ margin: 0 }}>The design deliverables were the UX/UI aligned with APEX and a Figma demo of the hub, alongside a Merchant Settings Hub user guide and an update to the APEX user guide.</p>
          </div>
        </div>
      )}

      {activeTab === "Things I've learned.." && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Things I&apos;ve learned..</h2>
          <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>Merchants do not see system boundaries.</strong> Android, device management and the payment app are separate to the people who build them. To the merchant they are one terminal, and the settings have to behave as one.</li>
            <li><strong>When scope is open, the structure is the design.</strong> With the list of settings still moving, the most useful work was a structure that could take a new setting, or lose one, without a redesign.</li>
            <li><strong>A separate app still needs one family.</strong> Splitting settings out of APEX was a technical decision. Keeping it feeling like APEX was the design one.</li>
          </ul>
        </div>
      )}

    </PageLayout>
  )
}
