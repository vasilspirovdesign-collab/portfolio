import { useState, useEffect } from 'react'
import harmonyProblem from '../assets/harmony-problem.png'
import harmonyIntro from '../assets/harmony-intro.png'
import harmonyKeyDecisions from '../assets/harmony-key-decisions.png'
import harmonyLearned from '../assets/harmony-learned.png'
import harmonyRole from '../assets/harmony-role.png'
import { t } from '../theme'
import { bodyText, heading, contentBlock, photoCard, photoImg } from '../styles'
import PageLayout from '../components/PageLayout'

const PROJECT = 'Harmony Design System'

const TABS = [
  'Introduction', 'Challenge', 'Problem', 'My Role', 'Process', 'Key Decisions', 'Solution', "Things I've learned..",
]

export default function HarmonyPage({ dark, onBack, onHome, onToggle }) {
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
        <>
          <div style={photoCard(dark)}>
            <img src={harmonyIntro} alt="Harmony Design System" style={photoImg} />
          </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '26px', maxWidth: '694px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h1 style={{ margin: 0, ...heading, color: textPrimary }}>Harmony: Design System for Axium Terminals</h1>
            <p style={{ margin: 0, ...bodyText, color: textPrimary }}>Role: Senior UX Designer · Android · Design System · Ingenico</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p style={{ margin: 0, ...bodyText, color: textPrimary }}>Harmony is Ingenico&apos;s design system for the Axium family of Android payment terminals and the APEX payment app that runs on them. It sets every visual rule a terminal screen depends on, from tokens, colour and type to grid, motion, iconography and partner logos, and it is documented in a versioned zeroheight site organised into Foundations, Components and Patterns.</p>
          </div>
        </div>
        </>
      )}

      {activeTab === 'Challenge' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Challenge</h2>
          <div style={photoCard(dark)}>
            <img src={harmonyProblem} alt="Harmony challenge illustration" style={{ ...photoImg, width: 'auto', height: '100%', maxHeight: '430px', maxWidth: '100%' }} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>A payment terminal serves two people in one transaction. The merchant runs settlement, updates and maintenance, and the customer taps a card and walks away. The same device might sit at a sunny market stall, in a dim bar, or in front of someone who struggles to read small print, and it might carry Ingenico&apos;s brand or a bank&apos;s. Harmony had to handle all of that:</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>One token set and one layout model for compact pinpads, mobile terminals, tablets and checkout hubs</li>
              <li>Light and dark modes, plus a High-contrast theme for low vision</li>
              <li>White-label branding for clients without forking the system</li>
              <li>Documentation detailed enough for engineers to build from without a designer on call</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'Problem' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Problem</h2>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>Every new terminal screen started from guesses about colour, spacing and contrast. Values were hardcoded and drifted between flows. Accessibility was fixed one screen at a time. Rebranding for a client meant searching through files. The team also lacked a shared vocabulary, so &ldquo;theme&rdquo; and &ldquo;mode&rdquo; meant different things to different people. Harmony needed to define each value once, let every theme, mode and component inherit it, and give everyone the same words for talking about it.</p>
          </div>
        </div>
      )}

      {activeTab === 'My Role' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>My Role</h2>
          <div style={photoCard(dark)}>
            <img src={harmonyRole} alt="My Role" style={{ ...photoImg, width: 'auto', height: '100%', maxHeight: '430px', maxWidth: '100%' }} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>As a designer in Ingenico&apos;s Global Solutions Design Team, I worked on Harmony while designing the APEX Settings hub and its settlement, software update, maintenance and connectivity flows, which tested the system against real terminal constraints. I worked with engineering on feasibility and on keeping token names identical between Figma and code.</p>
          </div>
        </div>
      )}

      {activeTab === 'Process' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Process</h2>
          <ol style={{ margin: 0, paddingLeft: '24px', listStyleType: 'decimal', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>Layering</strong> - Separated values into Reference tokens (raw palette and scales), System tokens (meaning: text, surface, stroke) and Component tokens (placement: OTP input, Popover and more).</li>
            <li><strong>Formats</strong> - Mapped how each terminal type is actually held and defined portrait and landscape templates for those formats.</li>
            <li><strong>Themes and modes</strong> - Gave every token a value for Light, Dark and High-contrast, then tested each one on real terminal screens.</li>
            <li><strong>Vocabulary</strong> - Wrote down what &ldquo;theme&rdquo; and &ldquo;mode&rdquo; mean so design, engineering and clients use the terms the same way.</li>
            <li><strong>Documentation</strong> - Published everything in zeroheight with release notes, a version switcher, links to the Axium Framework and APEX docs, and a feedback prompt on every page.</li>
          </ol>
        </div>
      )}

      {activeTab === 'Key Decisions' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Key Decisions</h2>
          <div style={photoCard(dark)}>
            <img src={harmonyKeyDecisions} alt="Harmony key decisions" style={{ ...photoImg, width: '100%' }} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}><strong>High-contrast changes how the screen reads.</strong> The High-contrast theme goes beyond swapping colours. Popover descriptions grow from Body 01 to 38px, with line height rising from 24 to 40. Labels step up from Title 01 to Heading 01. Stroke tokens that are 0 in Light and Dark become 1-4px borders. A low-vision user gets larger type, more space between lines and clear edges from one switch, with no separate component library behind it.</p>
            <p style={{ margin: 0 }}><strong>Three token layers, so one change carries everywhere.</strong> Reference tokens hold the values. System tokens give them meaning, such as Text.Ink.Secondary. Component tokens like OTP input.Pending.Bg decide where they land. Switching theme or mode only changes the mapping, and every screen follows.</p>
            <p style={{ margin: 0 }}><strong>Design for how the terminal is held.</strong> Most terminals never rotate, and pivotable models are rarely turned. Harmony designs for fixed portrait and fixed landscape. Pivotable devices get a portrait-first layout that still works when rotated, with no landscape-only flows, screens or components.</p>
            <p style={{ margin: 0 }}><strong>Same zones, any shape.</strong> Every screen uses the same zones: status bar, navigation, main content and actions. Landscape adds a context column for previews and summaries. Actions are fixed at the bottom in portrait and sit lower right in landscape, so the confirm button is in the same place on a pinpad and on a checkout hub.</p>
          </div>
        </div>
      )}

      {activeTab === 'Solution' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Solution</h2>
          <p style={{ margin: 0, ...bodyText, color: textPrimary, fontStyle: 'italic' }}>Tokens · Colour · Typography · Grid & layout · Elevation · Icons & pictograms · Motion · Logos · Themes</p>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}><strong>Three-tier tokens</strong> - Reference - System - Component, each resolved for Light, Dark and High-contrast and shared across platforms.</p>
            <p style={{ margin: 0 }}><strong>Colour</strong> - Identity, functional, greyscale and surface palettes. Success, Warning and Danger ramps are tuned for every theme, so payment outcomes read at a glance.</p>
            <p style={{ margin: 0 }}><strong>Grid & layout</strong> - Portrait templates for pinpads and mobile terminals, landscape templates for tablets and checkout hubs, a 4dp base unit, a functional-zone map, and a rotation policy for each format.</p>
            <p style={{ margin: 0 }}><strong>Themes</strong> - Unicorn as the default, Ingenico for white labelling, and High-contrast for accessibility. Clients can define a light theme, a dark theme or both.</p>
            <p style={{ margin: 0 }}><strong>Elevation & interaction</strong> - Three shadow levels (Raised, Pop, Modal), documented states and a native-feeling ripple effect.</p>
            <p style={{ margin: 0 }}><strong>Living documentation</strong> - Versioned zeroheight site with release notes, links to engineering docs, and per-page feedback.</p>
          </div>
        </div>
      )}

      {activeTab === "Things I've learned.." && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Things I&apos;ve learned..</h2>
          <div style={photoCard(dark)}>
            <img src={harmonyLearned} alt="Things I've learned" style={{ ...photoImg, width: '100%' }} />
          </div>
          <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>Contrast was only half the accessibility problem.</strong> Colour alone doesn&apos;t help someone who can&apos;t read 14px text. Scaling type and line height inside the same theme made High-contrast usable for the people it was designed for.</li>
            <li><strong>Two definitions saved a lot of meetings.</strong> Once &ldquo;mode&rdquo; meant the user&apos;s device setting and &ldquo;theme&rdquo; meant a design decision, client conversations about white labelling got much shorter.</li>
            <li><strong>The rarest case doesn&apos;t get its own screens.</strong> Designing every flow for every orientation would have doubled the work for a feature almost nobody uses. Calling it &ldquo;degraded but functional&rdquo; kept the system maintainable.</li>
          </ul>
        </div>
      )}

    </PageLayout>
  )
}
