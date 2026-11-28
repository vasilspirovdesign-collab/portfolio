import { useState, useEffect } from 'react'
import payooIntro from '../assets/payoo-intro.png'
import payooSolution from '../assets/payoo-solution.png'
import payooUserFlows from '../assets/payoo-user-flows.png'
import payooLearned from '../assets/payoo-learned.png'
import { t } from '../theme'
import { bodyText, heading, contentBlock, photoCard, photoImg } from '../styles'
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
            <p style={{ margin: 0, ...bodyText, color: textPrimary }}>Role: Lead UX/UI Designer · Client: Payoo · Ingenico SoftPOS white label · Android · Prototype</p>
          </div>
          <div style={photoCard(dark)}><img src={payooIntro} alt="Payoo WL Prototype overview" style={photoImg} /></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              "Payoo WL is Payoo's deployment of Ingenico's white-label SoftPOS app for Android. The app turns a merchant's Android device into a card terminal: ring up a sale, take the card, issue a receipt, and handle refunds, voids and end-of-day totals.",
              "Ingenico designs the template once and licenses it to banking and fintech partners such as Payoo. Each partner ships it to their merchants under their own brand, logo, colors and configuration, as if they had built it themselves.",
              "The core challenge is a payment terminal that can wear any brand without breaking. That meant token-based theming at the system level, a neutral base UI that sits naturally under any identity, and a clear line between what partners can configure and what stays locked for usability and compliance.",
              "The prototype covers the core terminal flows: sign-in, sale, transactions, refund, void, analytics and settings. It was built to validate the white-label system under Payoo's brand before full development, and to serve as the reference for configuring later partner deployments.",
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
            <p style={{ margin: 0 }}>Make one terminal look native to many brands, without becoming so generic that it serves none of them.</p>
            <p style={{ margin: 0 }}>White label sounds like a theming problem. In practice it is a system design problem. Every component, layout and line of copy has to survive brands you do not control: a pale yellow primary, a very wide logo, a language with longer strings, a feature set three modules smaller than the default.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Brand range</strong> - Components must stay accessible and balanced with any colors a partner brings, including low-contrast primaries and oversized logos.</li>
              <li><strong>Feature flags</strong> - Screens must stay coherent when optional modules are switched off, with no gaps or broken layouts.</li>
              <li><strong>Content variation</strong> - Strings, legal copy and support contacts differ per partner, so no copy can be baked into the design.</li>
              <li><strong>Compliance and security</strong> - Payment confirmations, PIN entry and legal disclosures must stay locked, whatever a partner wants to configure.</li>
            </ul>
            <p style={{ margin: 0 }}>The prototype had to prove the system held under these conditions, not just that it looked good in the default brand.</p>
          </div>
        </div>
      )}

      {activeTab === 'My Role' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>My Role</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>Lead UX/UI designer, with full ownership of the design system behind the white-label template and of the Payoo prototype, from token architecture to high-fidelity Android screens.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Design tokens</strong> - Color, typography, radius, spacing and icon tokens, structured for per-brand theme swaps with Figma variable modes.</li>
              <li><strong>Component library</strong> - Neutral base components that hold under any brand configuration.</li>
              <li><strong>User flows</strong> - Sign-in, sale, transactions, refund, void, analytics and settings.</li>
              <li><strong>High-fidelity prototype</strong> - Implementation-ready Android screens across the core flows.</li>
              <li><strong>Brand configuration model</strong> - What partners can change, what is locked, and why.</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'Process' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Process</h2>
          <ol style={{ margin: 0, paddingLeft: '24px', listStyleType: 'decimal', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>Tokens first.</strong> Before any screens, I mapped the full token layer: brand colors (primary, secondary, surface, error), type scale, radius and spacing. Tokens sit in two layers: primitives hold the raw values, semantic tokens name the roles. A brand swap changes only the primitives, so semantic tokens and components stay untouched.</li>
            <li><strong>Worst-case brand testing.</strong> I stress-tested components against difficult brand inputs: a pale yellow primary, a monochrome palette, a logo twice the expected width. Anything that failed contrast or broke layout was redesigned before default-brand polish.</li>
            <li><strong>Flow mapping.</strong> I mapped the terminal flows before wireframes: sign-in and device setup, sale (amount, card, PIN, outcome, receipt), transactions, refund, void, analytics and settings. Feature-flag states were mapped alongside the default flows, not as an afterthought.</li>
            <li><strong>Android patterns.</strong> I followed Material Design where it fit the interaction model, and departed from it deliberately where payments needed different affordances, mainly confirmation steps and biometric prompts.</li>
            <li><strong>Prototype to validate.</strong> The prototype tested the system under real brand conditions rather than showcasing the default theme. I applied several brand configurations to the same component set to confirm the token architecture held before handoff.</li>
          </ol>
        </div>
      )}

      {activeTab === 'Key Decisions' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Key Decisions</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}><strong>Design for the worst brand, not the best.</strong> The instinct in white label is to build against a clean reference brand and assume the others will be similar. Partners actually arrive with pale primaries, oversized logos and long strings in languages you did not plan for. Building against the most demanding plausible inputs, before any polish, meant the default brand inherited a robust system instead of the other way around.</p>
            <p style={{ margin: 0 }}><strong>Two token layers to separate brand from structure.</strong> A single layer that mixed raw values with semantic roles made theme swaps fragile: changing a value in one place could break it somewhere else. Splitting primitives from the semantic tokens that components reference meant a full brand swap touched only the primitive layer, with no structural side effects.</p>
            <p style={{ margin: 0 }}><strong>Lock the compliance and confirmation steps.</strong> Partners expect control over brand, content and features. They do not get control over the confirmation before an irreversible sale, refund or void, the PIN entry step, or the legal disclosures. Defining these as locked early, and explaining why, headed off configuration requests that would have weakened the product's compliance position.</p>
            <p style={{ margin: 0 }}><strong>Feature flags as first-class design states.</strong> Screens designed only in their fully featured state break when modules are switched off. Treating each optional module as a design state to resolve, not a variation to patch in development, kept layouts coherent whatever combination a partner deployed.</p>
          </div>
        </div>
      )}

      {activeTab === 'Solution' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Solution</h2>
          <div style={photoCard(dark)}><img src={payooSolution} alt="Payoo core payment flow" style={photoImg} /></div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>A token-based Android SoftPOS template that Payoo, or any other bank or fintech, can deploy under its own brand, with full control over identity and configuration, and compliance and security flows locked.</p>
            <p style={{ margin: 0 }}><strong>Sign-in and device setup.</strong> Branded splash, email and PIN sign-in with biometrics where supported, a lock screen after inactivity, password reset and device registration. Configurable slots for legal copy, support contacts and brand voice.</p>
            <p style={{ margin: 0 }}><strong>Sale.</strong> Amount entry, card presentation, PIN, processing and outcome, then a printed receipt, an eReceipt or none. A locked confirmation gate before the payment goes through, the same in every brand.</p>
            <p style={{ margin: 0 }}><strong>Transactions.</strong> A filterable history with a status on every entry, a detail view, and refund or void straight from the detail. Built to hold across each partner's currency formats and transaction vocabulary.</p>
            <p style={{ margin: 0 }}><strong>Refund and void.</strong> One shared confirmation, processing and outcome pattern, locked across all brand configurations.</p>
            <p style={{ margin: 0 }}><strong>Analytics.</strong> End-of-day totals, a trend chart and a breakdown by payment method.</p>
            <p style={{ margin: 0 }}><strong>Settings.</strong> Connectivity, receipt printing, terminal pairing and logout, with partner-configurable support contacts.</p>
          </div>
        </div>
      )}

      {activeTab === 'User Flows' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>User Flows</h2>
          <div style={photoCard(dark)}><img src={payooUserFlows} alt="Payoo user flows — transactions, analytics, settings" style={photoImg} /></div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Login</h3>
              <p style={{ margin: 0 }}>The entry point for every user. A branded splash leads to sign-in with email and PIN, with biometrics on supported devices. A lock screen catches re-entry after inactivity without a full sign-out. Password reset and device registration branch off the main path, each with its own confirmation and verification steps.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Sale</h3>
              <p style={{ margin: 0 }}>The core flow and the most used path in the product. The merchant enters the amount, picks a payment method if needed, and presents the terminal for the card: tap, insert or swipe. The flow covers PIN entry, processing, and success or decline. A successful sale goes to receipt options: print, eReceipt or skip. Pre-auth and Sonic are variants within this flow, not separate journeys.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Transactions</h3>
              <p style={{ margin: 0 }}>A filterable list of every processed transaction, each with its status: completed, voided, declined, refunded or failed. Selecting one opens the detail view with amount, method, timestamp and available actions. Eligible transactions can be voided or refunded right there, without going back to the home screen. Declines and failures get their own detail screens with specific messaging, not a generic error.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Refund</h3>
              <p style={{ margin: 0 }}>Started from the transaction detail. The merchant enters a full or partial amount, and the terminal prompts for the card to complete the return. It mirrors the sale: a locked confirmation before the irreversible action, processing, then success or failure. For partial refunds, the confirmation shows the original amount next to the refund to reduce errors.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Void</h3>
              <p style={{ margin: 0 }}>For transactions that have not settled yet. The merchant selects the transaction and confirms, with no card needed. A single confirmation screen shows the amount and a clear warning that the action cannot be undone. Processing and outcomes match sale and refund, so every terminal action works the same way.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Analytics</h3>
              <p style={{ margin: 0 }}>A summary of sales volume, transaction count and revenue over a chosen period. It is built for a quick end-of-shift or end-of-day check, not deep analysis: top-line totals, a trend chart and a breakdown by payment method. Date range and station filters let merchants scope the data to their own activity.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, fontSize: '16px', color: textPrimary }}>Settings</h3>
              <p style={{ margin: 0 }}>Terminal configuration, connectivity and account. Merchants manage WiFi and network, set receipt printing preferences and reach app settings. The get-connected flow handles first-time terminal pairing and switching between devices. Terminals with a battery also manage charging here. Logout sits at the bottom and asks for confirmation before signing the device out.</p>
            </div>

          </div>
        </div>
      )}

      {activeTab === "Things I've learned.." && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Things I&apos;ve learned..</h2>
          <div style={photoCard(dark)}><img src={payooLearned} alt="One template, any brand" style={photoImg} /></div>
          <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>White label is a system design problem, not a theming problem.</strong> Treat it as theming, apply tokens and swap colors, and you get a product that looks brandable but breaks under real partner conditions. The structural calls decide whether the system holds: what is locked, how feature flags affect layout, how copy varies. Theming comes last, not first.</li>
            <li><strong>What partners cannot change matters as much as what they can.</strong> Early on, flexibility felt like something to maximize. The better frame was to define the locked core first, the flows and patterns that must stay consistent for compliance, security and usability, and then decide what could flex around it. Partners with clear boundaries made better decisions than partners handed open-ended flexibility.</li>
            <li><strong>The neutral base UI is the hardest problem in white label.</strong> A component that looks considered under a strong brand can look unfinished under a minimal one. A base that reads as intentionally neutral, not defaulted, took more deliberate choices about proportion, spacing and type hierarchy than a single-brand product would. Neutral is not the absence of design; it is a specific design target.</li>
          </ul>
        </div>
      )}

    </PageLayout>
  )
}
