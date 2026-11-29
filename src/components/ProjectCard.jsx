import { useState } from 'react'
import { t } from '../theme'
import opusEduCover from '../assets/opus-edu-cover.png'
import opusAICover from '../assets/opus-ai-cover.png'
import hederaThumb from '../assets/hedera-thumb.png'
import carbonchainThumb from '../assets/carbonchain-thumb.png'
import abuDhabiThumb from '../assets/abu-dhabi-thumb.png'
import bnbThumb from '../assets/bnb-thumb.png'
import metawinThumb from '../assets/metawin-thumb.png'
import limechainThumb from '../assets/limechain-thumb.png'
import isoqThumb from '../assets/iso-q-thumb.png'
import hederaMultisigThumb from '../assets/hedera-multisig-thumb.png'
import harmonyThumb from '../assets/harmony-thumb.png'
import payooThumb from '../assets/payoo-thumb.png'
import ex2Thumb from '../assets/ex2-thumb.png'
import merchantSettingsHubThumb from '../assets/merchant-settings-hub-thumb.png'

const CONTAIN_BG = {
  'Harmony Design System': '#0D1240',
}

const THUMBNAILS = {
  'Opus Edu': opusEduCover,
  'Opus Edu AI': opusAICover,
  'Hedera Transaction Tool': hederaThumb,
  'Rowan Carbon Chain': carbonchainThumb,
  'Explore Abu Dhabi': abuDhabiThumb,
  'Binomial': bnbThumb,
  'Metawin': metawinThumb,
  'LimeCN Web3 Design System': limechainThumb,
  'ISO-Q Investment Platform': isoqThumb,
  'Hedera MultiSig': hederaMultisigThumb,
  'Harmony Design System': harmonyThumb,
  'Payoo WL Prototype': payooThumb,
  'EX2: Hardware Support in APEX': ex2Thumb,
  'Merchant Settings Hub': merchantSettingsHubThumb,
}

export default function ProjectCard({ title = 'Opus Edu', description, dark: isDark, onClick, empty, visited = false }) {
  const [hovered, setHovered] = useState(false)

  if (empty) {
    return <div aria-hidden="true" style={{ width: '340px', flexShrink: 0 }} />
  }

  const borderColor = isDark ? '#414141' : hovered ? '#e0e0e0' : '#f0f0f0'

  return (
    <article
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.() } }}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}
      aria-label={onClick ? `View ${title} project` : undefined}
      style={{
        width: '340px', flexShrink: 0, borderRadius: '16px', overflow: 'hidden',
        backgroundColor: t(isDark, 'cardBg'),
        border: `1px solid ${borderColor}`,
        cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '8px',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'border-color 260ms cubic-bezier(0.22,1,0.36,1), transform 260ms cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      {/* Image */}
      <div style={{ width: '100%', aspectRatio: '329 / 219', overflow: 'hidden', position: 'relative', background: CONTAIN_BG[title] || 'transparent' }}>
        {THUMBNAILS[title]
          ? <img src={THUMBNAILS[title]} alt={title} style={{ width: '100%', height: '100%', objectFit: CONTAIN_BG[title] ? 'contain' : 'cover', display: 'block' }} />
          : <div style={{ width: '100%', height: '100%', background: isDark ? '#2a2a2a' : '#f0f0f0' }} />
        }
      </div>

      {/* Text */}
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '4px', padding: '12px', height: '136px' }}>
        <div style={{ height: '38px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
          <p style={{
            margin: 0, fontFamily: "Bitter, Georgia, serif",
            fontSize: '16px', fontWeight: 400, lineHeight: 1.2,
            letterSpacing: '-0.18px',
            color: isDark ? '#ffffff' : t(isDark, 'text'),
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%',
          }}>
            {title}
          </p>
        </div>
        {description && (
          <p style={{
            margin: 0, fontFamily: "Bitter, Georgia, serif",
            fontSize: '14px', fontWeight: 400, lineHeight: 1.4,
            color: t(isDark, 'muted'),
            display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {description}
          </p>
        )}

      </div>
    </article>
  )
}
