import { t } from './theme'

// Type scale: the only typography styles in the project. Spread one into a
// style object and override color/weight there, never size or spacing.
const FONT = '"Inter", sans-serif'

// 22px: site name, page-level labels, breadcrumb separator
export const display = {
  fontFamily: FONT,
  fontSize: '22px', fontWeight: 400, lineHeight: '28px', letterSpacing: '0.22px',
}

// 16px bold: case study titles and section headings
export const heading = {
  fontFamily: FONT,
  fontSize: '16px', fontWeight: 700, lineHeight: '22px', letterSpacing: '0.16px',
}

// 16px: long-form reading text
export const bodyText = {
  fontFamily: FONT,
  fontSize: '16px', fontWeight: 400, lineHeight: '25.6px', letterSpacing: '0px',
}

// 16px single-line UI text: nav, breadcrumbs, tabs, buttons, links, card titles
export const labelText = {
  fontFamily: FONT,
  fontSize: '16px', fontWeight: 400, lineHeight: '20px', letterSpacing: '-0.16px',
}

// 14px: card descriptions, image captions
export const small = {
  fontFamily: FONT,
  fontSize: '14px', fontWeight: 400, lineHeight: '20px', letterSpacing: '0px',
}

export const photoCard = (dark) => ({
  width: '694px', height: '462px',
  backgroundColor: t(dark, 'cardBg'),
  borderRadius: '16px', padding: '16px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  flexShrink: 0, boxSizing: 'border-box',
})

export const photoImg = {
  width: '623px', height: 'auto', borderRadius: '8px', display: 'block',
}

export const contentBlock = {
  display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '694px',
}
