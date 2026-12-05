const ALL_PROJECTS = [
  { title: 'Merchant Dashboard', category: 'payments', hidden: true, description: 'Phase 2 of the APEX home screen - moving settings into the Merchant Settings Hub and connecting the two apps with one tap, the right access level, and a clean way back to payments.' },
  { title: 'Merchant Settings Hub', category: 'payments', description: 'A standalone settings app for Ingenico AXIUM terminals - bringing Android, device and APEX settings into one place, styled as part of APEX.' },
  { title: 'EX2: Hardware Support in APEX', category: 'payments', description: 'Android Next Gen terminal hardware support integrated into the APEX payment app - enabling the EX2 device family across core flows.' },
  { title: 'Harmony Design System', category: 'payments', description: 'Ingenico\'s design system for the Axium family of Android payment terminals - covering tokens, colour, type, grid, motion, iconography, and partner logos, documented in a versioned zeroheight site.' },
  { title: 'Payoo WL Prototype', category: 'payments', description: 'A white-label Android payment app prototype for banking and fintech clients - built with token-based theming so each partner can apply their own brand without redesigning the product.' },
  { title: 'ISO-Q Investment Platform', category: 'defi', description: 'A regulated investment platform enabling accredited institutional investors to discover, subscribe to, and hold interests in private funds - with tokenized ownership, multi-currency support, and AIFM regulatory oversight.' },
  { title: 'Opus Edu', category: 'defi', description: 'OpusEdu is a platform where creators and learners connect to share and gain knowledge, powered by blockchain technology.' },
  { title: 'Binomial', category: 'defi', description: 'A shared security platform on BNB enabling restaking of native tokens and LSTs to provide economic security for Actively Validated Services.' },
  { title: 'Metawin', category: 'defi', description: 'A predictive markets platform within the MetaWin ecosystem - bet on real-life event outcomes across sports, politics, and crypto, resolved on-chain.' },
  { title: 'Explore Abu Dhabi', category: 'defi', description: 'A blockchain-powered tourism app for Solana Breakpoint 2025 - letting users claim NFT badges at landmarks, climb a leaderboard, and redeem points for real-world rewards.' },
  { title: 'Hedera MultiSig', category: 'defi', description: 'A web application bringing multi-signature wallet creation and collaborative transaction management to the Hedera network - making a capability previously limited to technical users available to a broader audience.' },
  { title: 'LimeCN Web3 Design System', category: 'defi', description: 'An open-source Web3 component library built on shadcn/ui and Tailwind CSS, covering wallet states, token display, transaction flows, and address patterns.' },
  { title: 'Opus Edu AI', category: 'defi', description: 'A context-aware AI onboarding assistant built into OpusEdu, guiding new users through Web3 concepts and actions at the moments that matter most.' },
  { title: 'Rowan Carbon Chain', category: 'defi', description: 'A blockchain-based platform for issuing, managing, and retiring carbon offset certificates via smart contracts.' },
  { title: 'Hedera Transaction Tool', category: 'defi', description: 'A transaction tool built on the Hedera network, enabling fast and low-cost token transfers with a clean, accessible interface.' },
]

export const PROJECTS = ALL_PROJECTS.filter(p => !p.hidden)

export const FEATURED = ['EX2: Hardware Support in APEX', 'ISO-Q Investment Platform', 'Payoo WL Prototype', 'Opus Edu']
  .map(title => PROJECTS.find(p => p.title === title))
