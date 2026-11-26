import { useState, useEffect } from 'react'
import { t } from '../theme'
import { bodyText, heading, contentBlock } from '../styles'
import PageLayout from '../components/PageLayout'

const PROJECT = 'Payoo WL Prototype'

const TABS = [
  'Introduction', 'Challenge', 'My Role', 'Process', 'Key Decisions', 'Solution', 'User Flows', "Things I've learned..",
]

export default function PayooPage({ dark, onBack, onHome, onToggle }) {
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
            <h1 style={{ margin: 0, ...heading, color: textPrimary }}>Payoo WL Prototype</h1>
            <p style={{ margin: 0, ...bodyText, color: textPrimary }}>Role: Senior UX Designer · Android · White Label · Prototype</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              'Payoo WL Prototype is a white-label Android payment application built for banking and fintech clients. The product is designed once and licensed to multiple partners — each deploying it under their own brand, with their own logo, colors, and configuration, as if they had built it themselves.',
              'The core design challenge is building a product that can wear any brand without breaking. That means token-based theming at the system level, a neutral base UI that sits naturally under any identity, and a clear separation between what clients can configure and what must stay locked to preserve usability and compliance.',
              'The prototype covers the primary payment flows across onboarding, account management, transfers, transaction history, and settings — designed to validate the white-label system before full development, and to serve as a reference for brand configuration across partner deployments.',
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
            <p style={{ margin: 0 }}>Designing a product that must look like it belongs to many different brands — without becoming generic to the point of being useless to any of them.</p>
            <p style={{ margin: 0 }}>White label sounds like a theming problem. In practice it is a system design problem. Every component, every layout decision, and every copy choice has to account for the fact that the product will be deployed by clients whose brand guidelines you do not control — a pale yellow primary color, a very wide logo, a language with longer strings, a feature set that is three modules smaller than the default.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Brand range</strong> — components must stay accessible and balanced across any color combination a client might bring, including low-contrast primaries and oversized logo assets</li>
              <li><strong>Feature flags</strong> — screens must remain coherent when optional modules are turned off, with no empty gaps or broken layouts</li>
              <li><strong>Content variation</strong> — strings, legal copy, and support contacts differ per client, so no copy can be baked into the design</li>
              <li><strong>Compliance and security flows</strong> — certain interaction patterns and legal disclosures must remain locked regardless of client configuration preferences</li>
            </ul>
            <p style={{ margin: 0 }}>The prototype had to validate that the system held under these conditions — not just that it looked good in the default brand.</p>
          </div>
        </div>
      )}

      {activeTab === 'My Role' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>My Role</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>Lead UX/UI Designer — full ownership of the white-label design system and prototype, from token architecture through high-fidelity Android screens.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Token-based design system</strong> — color, typography, radius, spacing, and icon tokens structured for per-brand theme swaps via Figma variable modes</li>
              <li><strong>Component library</strong> — neutral base components designed to hold across any brand configuration</li>
              <li><strong>User flows</strong> — onboarding, payment, account management, transaction history, and settings</li>
              <li><strong>High-fidelity Android prototype</strong> — implementation-ready screens across the primary flows</li>
              <li><strong>Brand configuration model</strong> — defining what clients can change, what is locked, and why</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'Process' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Process</h2>
          <ol style={{ margin: 0, paddingLeft: '24px', listStyleType: 'decimal', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>Token Architecture First</strong> — Before any screens, mapped the full token layer: brand colors (primary, secondary, surface, error), typography scale, border radius, and spacing. Each token was defined in two layers — a primitive layer (the raw values) and a semantic layer (the named roles). Brand swapping operates at the semantic layer, leaving the component layer untouched.</li>
            <li><strong>Worst-Case Brand Testing</strong> — Deliberately stress-tested components against difficult brand inputs: a pale yellow primary, a monochrome palette, a logo twice the expected width. Components that failed contrast or broke layout under these inputs were redesigned before moving to default-brand polish.</li>
            <li><strong>Flow Mapping</strong> — Mapped the primary payment flows before wireframes: onboarding (identity verification, account setup), payment (recipient selection, amount entry, confirmation, receipt), account management, transaction history, and settings. Feature flag states were mapped alongside the default flows, not as an afterthought.</li>
            <li><strong>Android-Specific Patterns</strong> — Applied Material Design conventions where they aligned with the product's interaction model, and departed from them deliberately where the payment context required different affordances — particularly around confirmation flows and biometric authentication prompts.</li>
            <li><strong>Prototype for Validation</strong> — The prototype was built to test the system under real brand conditions, not to demonstrate the default theme. Multiple brand configurations were applied to the same component set to confirm that the token architecture held before handoff.</li>
          </ol>
        </div>
      )}

      {activeTab === 'Key Decisions' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Key Decisions</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}><strong>Design for the worst brand, not the best.</strong> The instinct in white-label design is to build against a clean, well-specified reference brand and assume other brands will be similar. In practice, clients arrive with pale primaries, oversized logos, and very long strings in languages the designer did not account for. Building the component system against the most demanding plausible brand inputs — before any polish — meant the default brand inherited a more robust system rather than the other way around.</p>
            <p style={{ margin: 0 }}><strong>Two-layer token model to separate brand from structure.</strong> A single token layer that mixed color values with semantic roles made theme swaps fragile — changing a value in one place could break usage in another context. Separating primitives (the raw values) from semantic tokens (the named roles components reference) meant a full brand swap required changing only the primitive layer, with no risk of structural side effects.</p>
            <p style={{ margin: 0 }}><strong>Lock the compliance and confirmation flows.</strong> Clients expect control over brand, content, and feature configuration. They do not expect control over the confirmation step of an irreversible payment, the identity verification sequence, or the legal disclosure screens. Defining these as locked early — and communicating clearly why — prevented configuration requests that would have compromised the product's compliance position.</p>
            <p style={{ margin: 0 }}><strong>Feature flags as first-class design states.</strong> Screens designed only in their fully-featured state produce broken layouts when modules are disabled. Treating each optional module as a design state to be resolved — not a variation to be handled in development — meant the layout system remained coherent regardless of which feature combination a client deployed.</p>
          </div>
        </div>
      )}

      {activeTab === 'Solution' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Solution</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>A token-based Android payment system that any banking or fintech client can deploy under their own brand — with full control over identity and configuration, and locked structural integrity on compliance and security flows.</p>
            <p style={{ margin: 0 }}><strong>Onboarding</strong> — Identity verification, account creation, and initial setup flows with configurable content slots for legal copy, support contacts, and brand voice, built on locked interaction patterns for the verification and consent steps.</p>
            <p style={{ margin: 0 }}><strong>Payments</strong> — Recipient selection, amount entry, confirmation, and receipt screens with a deliberate confirmation gate before any irreversible action — locked across all brand configurations.</p>
            <p style={{ margin: 0 }}><strong>Account Management</strong> — Balance overview, linked accounts, and profile settings with configurable feature visibility based on client configuration.</p>
            <p style={{ margin: 0 }}><strong>Transaction History</strong> — Filterable transaction list with status indicators, amount display, and receipt access — designed to hold across different currency formats and transaction type vocabularies per client.</p>
            <p style={{ margin: 0 }}><strong>Settings</strong> — Security settings (biometrics, PIN, notification preferences) and account management, with client-configurable support contact destinations.</p>
          </div>
        </div>
      )}

      {activeTab === 'User Flows' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>User Flows</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Login</h3>
              <p style={{ margin: 0 }}>Entry point for all users. The flow opens on a branded splash screen, then routes to credential entry — email and PIN, with biometric authentication available on supported devices. A lock screen intercepts re-entry after inactivity without full sign-out. Reset password and device registration are handled as branching flows off the main login path, each with their own confirmation and verification steps.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Sale</h3>
              <p style={{ margin: 0 }}>The primary payment flow and the most frequently used path in the product. The merchant enters the sale amount, selects the payment method if required, and presents the terminal for card interaction — tap, insert, or swipe. The flow covers PIN entry, processing states, and branches into success and decline outcomes. Successful sales route to receipt options — print, eReceipt, or skip. Pre-auth and Sonic payment method screens are handled as variants within the same flow rather than separate journeys.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Transactions</h3>
              <p style={{ margin: 0 }}>A filterable list of all processed transactions with status indicators for each entry — completed, voided, declined, refunded, failed. Selecting a transaction opens the detail view with the full amount, method, timestamp, and available actions. From the detail view, eligible transactions can be voided or refunded without returning to the home screen. Decline and failure states each have their own detail screens with relevant messaging rather than generic error states.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Refund</h3>
              <p style={{ margin: 0 }}>Initiated from the transaction detail screen. The merchant enters the refund amount — full or partial — and the terminal prompts for card presentation to complete the return. The flow mirrors the sale confirmation structure: a locked confirmation step before the irreversible action, processing states, and a success or failure outcome. Partial refunds display the original amount alongside the refund value at the confirmation step to reduce errors.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Void</h3>
              <p style={{ margin: 0 }}>Available on transactions that have not yet settled. The merchant selects the transaction and confirms the void — no card presentation required. A single confirmation screen carries the transaction amount and a clear warning that the action cannot be undone. Processing and outcome states follow the same pattern as sale and refund to keep the interaction model consistent across all terminal actions.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Analytics</h3>
              <p style={{ margin: 0 }}>A summary dashboard showing sales volume, transaction counts, and revenue over configurable time periods. The view is designed for quick end-of-shift or end-of-day reference rather than deep analysis — top-level totals with a chart for trend visibility and a breakdown by payment method. Date range selection and station-level filtering allow merchants to scope the data to their own activity.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Settings</h3>
              <p style={{ margin: 0 }}>Covers terminal configuration, connectivity, and account management. Merchants can manage WiFi and network connection, configure receipt printing preferences, and access app-level settings. The get-connected flow handles initial terminal pairing and switching between connected devices. Charge management is accessible from settings for terminals with battery. Logout is positioned at the bottom of the settings hierarchy and requires confirmation before signing out of the device.</p>
            </div>

          </div>
        </div>
      )}

      {activeTab === "Things I've learned.." && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Things I&apos;ve learned..</h2>
          <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>White label is a system design problem, not a theming problem.</strong> Approaching it as a theming exercise — apply tokens, swap colors — produces a product that looks brandable but breaks under real client conditions. The structural decisions (what is locked, how feature flags affect layout, how copy variation is handled) determine whether the system holds. Theming is the last step, not the frame for all the others.</li>
            <li><strong>Defining what clients cannot change is as important as defining what they can.</strong> Early in the project, configuration flexibility felt like a feature to maximize. The more useful frame was defining the locked core first — the flows and patterns that must remain consistent for compliance, security, and usability — and then identifying what could flex within that constraint. Clients with clear configuration boundaries made better decisions than clients presented with open-ended flexibility.</li>
            <li><strong>The neutral base UI is the hardest design problem in white label.</strong> A component that looks considered under a strong brand identity can look unfinished under a minimal one. Building a base that reads as intentionally neutral — not defaulted — required more deliberate decisions about proportion, spacing, and typographic hierarchy than a single-brand product would have needed. The neutral base is not the absence of design; it is a specific design target.</li>
          </ul>
        </div>
      )}

    </PageLayout>
  )
}
