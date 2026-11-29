import { useState, useEffect } from 'react'
import { t } from '../theme'
import { bodyText, heading, contentBlock, photoCard, photoImg } from '../styles'
import PageLayout from '../components/PageLayout'
import ex2Intro from '../assets/ex2-intro.png'
import ex2Role from '../assets/ex2-role.png'
import ex2KeyDecisions from '../assets/ex2-key-decisions.png'
import ex2Solution from '../assets/ex2-solution.png'
import ex2UserFlows from '../assets/ex2-user-flows.png'
import ex2Learned from '../assets/ex2-learned.png'

const PROJECT = 'EX2: Hardware Support in APEX'

const TABS = [
  'Introduction', 'Challenge', 'My Role', 'Process', 'Key Decisions', 'Solution', 'User Flows', "Things I've learned..",
]

export default function EX2Page({ dark, onBack, onHome, onToggle }) {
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
            <h1 style={{ margin: 0, ...heading, color: textPrimary }}>APEX on AXIUM EX2</h1>
            <p style={{ margin: 0, ...bodyText, color: textPrimary }}>Role: Lead UX Designer · Ingenico · APEX payment app · AXIUM EX2 Android terminal</p>
          </div>
          <div style={photoCard(dark)}>
            <img src={ex2Intro} alt="EX2 Introduction" style={photoImg} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              "AXIUM EX2 is Ingenico's next-generation Android payment terminal: a compact, single-screen device that works in the hand or on a countertop base. APEX is the payment application merchants use on it to take sales, add tips, issue refunds and check the terminal.",
              "APEX already ran on the larger DX8, which has a built-in printer and a second, customer-facing screen. EX2 has neither. It adds haptics and moves to Android 14 and the PCI PTS v7 security standard. APEX on EX2 also supports a high-contrast accessibility theme. The job was to bring the full APEX experience to the new device without losing anything merchants or cardholders relied on.",
              "The work covers the core terminal flows on EX2: sale with tip, refund, receipts and terminal info, validated on early hardware ahead of the device's market launch.",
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
            <p style={{ margin: 0 }}>Fit a payment app built for two screens and a printer onto one screen, with no printer, without making either the merchant or the cardholder work harder.</p>
            <p style={{ margin: 0 }}>A new terminal looks like a porting job. In practice every hardware difference reaches the experience. Each assumption the DX8 design made about where people look, what they hold and what comes out of the device had to be checked again.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>One screen, two people.</strong> On DX8 the cardholder has their own display. On EX2, tip entry, card prompts and confirmations happen on the merchant's screen, so the device changes hands mid-flow.</li>
              <li><strong>No printer.</strong> Every flow that ended with a paper receipt needed a digital ending that still felt complete to both sides.</li>
              <li><strong>New feedback channel.</strong> Haptics are new to the platform. Used badly, they add noise; used well, they confirm a tap or a payment without anyone looking at the screen.</li>
              <li><strong>Platform and compliance.</strong> Android 14 and PCI PTS v7 change system behavior and secure PIN entry, and those steps cannot be redesigned freely.</li>
              <li><strong>Same configuration, new device.</strong> Merchants and acquirers configure APEX the same way on every terminal, so the EX2 experience had to sit inside the current configuration model, not beside it.</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'My Role' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>My Role</h2>
          <div style={photoCard(dark)}>
            <img src={ex2Role} alt="APEX on AXIUM EX2" style={photoImg} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>Lead UX Designer for APEX on EX2, owning how the payment flows adapt to the new hardware, from flow mapping to high-fidelity screens.</p>
            <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Hardware gap analysis.</strong> Mapped every DX8 flow against what EX2 has and lacks: printer, second screen, haptics, screen size.</li>
              <li><strong>Single-screen flows.</strong> Redesigned the customer-facing steps - tip, card prompt and confirmation - for one shared screen.</li>
              <li><strong>Digital receipts.</strong> Defined the end of every flow without paper.</li>
              <li><strong>Haptic patterns.</strong> Defined when the terminal vibrates and when it stays silent.</li>
              <li><strong>High-fidelity screens.</strong> EX2 screens for sale with tip, refund and terminal info, used in the system demo.</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'Process' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Process</h2>
          <ol style={{ margin: 0, paddingLeft: '24px', listStyleType: 'decimal', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>Start from the hardware gap.</strong> I listed each DX8 flow and marked every step that touched the printer or the second screen. That list set the scope: what could port as is, what needed a new pattern, and what needed a new ending.</li>
            <li><strong>Design the hand-over.</strong> With one screen, the flow has a moment where the merchant turns the terminal to the cardholder and a moment where it comes back. I made those moments explicit: a clear customer-facing state for tip and card, and a clear return to the merchant view.</li>
            <li><strong>Replace the printer.</strong> Each flow that printed now offers a digital receipt or none. The outcome screen carries the weight the paper slip used to, so it shows everything the merchant needs to close the sale.</li>
            <li><strong>Add haptics with restraint.</strong> I limited vibration to moments that matter without looking: card read, payment approved, payment declined. Everything else stays silent.</li>
            <li><strong>Validate on real hardware.</strong> Early EX2 units ran sale with tip, refund and terminal info for the system demo, and the layouts were checked on the device itself, not only in Figma.</li>
          </ol>
        </div>
      )}

      {activeTab === 'Key Decisions' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Key Decisions</h2>
          <div style={photoCard(dark)}>
            <img src={ex2KeyDecisions} alt="Sale with tip flow" style={photoImg} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}><strong>Treat the hand-over as a screen state, not a gap in the flow.</strong> Without a second display, the easy fix is to show the same merchant screen to the cardholder. Making the customer-facing steps their own state - with larger targets, plain wording and no merchant controls - kept the cardholder from tapping something they should not.</p>
            <p style={{ margin: 0 }}><strong>Make the outcome screen the receipt.</strong> With no printer, the approval screen is the last thing both people see. It shows the amount, tip, method and status clearly enough to stand in for paper, with digital receipt options right there.</p>
            <p style={{ margin: 0 }}><strong>Haptics confirm, they do not decorate.</strong> A vibration on every tap would make the one that matters - approved or declined - easy to miss. Keeping haptics to a few payment events made them a signal merchants can trust.</p>
            <p style={{ margin: 0 }}><strong>Do not touch what the standards own.</strong> Secure PIN entry and the payment confirmation follow PCI PTS v7 and stay as specified. The design work went around them, into the hand-over, the feedback and the ending.</p>
          </div>
        </div>
      )}

      {activeTab === 'Solution' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Solution</h2>
          <div style={photoCard(dark)}>
            <img src={ex2Solution} alt="No second screen. No printer. Nothing missing." style={photoImg} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <p style={{ margin: 0 }}>APEX on EX2: the same payment app merchants know from DX8, rebuilt for a single-screen terminal with no printer, haptic feedback and Android 14.</p>
            <p style={{ margin: 0 }}><strong>Sale with tip.</strong> Amount entry by the merchant, then a customer-facing tip step and card prompt on the same screen, then the outcome and receipt options.</p>
            <p style={{ margin: 0 }}><strong>Refund.</strong> Started from the transaction, with a confirmation before the irreversible step and the same outcome pattern as a sale.</p>
            <p style={{ margin: 0 }}><strong>Digital receipts.</strong> Email or SMS receipt, or none, in place of the paper slip.</p>
            <p style={{ margin: 0 }}><strong>Terminal info.</strong> Device, software and connection details in one place for merchants and support.</p>
            <p style={{ margin: 0 }}><strong>Haptic feedback.</strong> Vibration on card read, approval and decline.</p>
          </div>
        </div>
      )}

      {activeTab === 'User Flows' && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>User Flows</h2>
          <div style={photoCard(dark)}>
            <img src={ex2UserFlows} alt="Sale with tip user flow" style={photoImg} />
          </div>
          <div style={{ ...bodyText, color: textPrimary, display: 'flex', flexDirection: 'column', gap: '32px' }}>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Sale / Send receipt</h3>
              <p style={{ margin: 0 }}>Amount entry, tip, card presentation, outcome, receipt. Variants covered: digital receipt, CVM is signature, resend receipt, sale with surcharge and tax.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Force Sale</h3>
              <p style={{ margin: 0 }}>Sale completed with a manual auth code when the host is unreachable. Same outcome pattern as a standard sale.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Void</h3>
              <p style={{ margin: 0 }}>Cancels a transaction before it settles. The merchant selects the original transaction and confirms before anything is reversed.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Refund</h3>
              <p style={{ margin: 0 }}>Full or partial return against an original transaction. Both amounts are shown on a confirmation screen before the card is presented. Void Pre-auth - cancelling an open pre-authorisation - is covered as a sub-flow.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Pre-auth</h3>
              <p style={{ margin: 0 }}>Reserves funds without capturing them. Used in hotels, car rentals, and similar contexts. Sub-flows: Pre-auth completion - capturing the reserved amount with adjustment - and Force Pre-auth for when the host is offline.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Settlement</h3>
              <p style={{ margin: 0 }}>Closes the current batch and sends all held transactions to the host. The outcome screen confirms totals by card type.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Partial Auth</h3>
              <p style={{ margin: 0 }}>Approves a sale for less than the requested amount when the card balance is short. The cardholder sees what was approved and can cover the rest by another method.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Cashback</h3>
              <p style={{ margin: 0 }}>The cardholder requests cash on top of a purchase. The cashback amount is added to the sale total and shown on the outcome screen.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Clerk logon / logoff</h3>
              <p style={{ margin: 0 }}>Ties transactions to a clerk ID. Logon locks the terminal to that clerk; logoff releases it for the next shift.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, ...heading, color: textPrimary }}>Balance inquiry</h3>
              <p style={{ margin: 0 }}>Checks the available balance on a card without starting a transaction. The result is shown on screen and can be sent as a digital receipt.</p>
            </div>

          </div>
        </div>
      )}

      {activeTab === "Things I've learned.." && (
        <div style={contentBlock}>
          <h2 style={{ margin: 0, ...heading, color: textPrimary }}>Things I&apos;ve learned..</h2>
          <div style={photoCard(dark)}>
            <img src={ex2Learned} alt="Things I've learned" style={photoImg} />
          </div>
          <ul style={{ margin: 0, paddingLeft: '24px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '32px', ...bodyText, color: textPrimary }}>
            <li><strong>Hardware is part of the interaction design.</strong> Taking away a screen or a printer does not shrink the product; it moves work onto the screens that remain. Each hardware difference had to be traced through every flow it touched.</li>
            <li><strong>Shared screens need clear ownership.</strong> When two people use one device, each screen has to say whose turn it is. Making that explicit removed most of the confusion a single screen could cause.</li>
            <li><strong>New capabilities need a reason before a pattern.</strong> Haptics were new, and the temptation was to use them everywhere. Deciding first what they were for kept them useful.</li>
          </ul>
        </div>
      )}

    </PageLayout>
  )
}
