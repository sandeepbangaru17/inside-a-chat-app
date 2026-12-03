import type { SVGProps } from 'react'
import type { CourseId } from '../courses'

const base = (p: SVGProps<SVGSVGElement>) => ({
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...p,
})

/** Each course's mark, drawn in that course's brand colour. Generic shapes, not the apps' logos. */
export function CourseLogo({ course, ...p }: SVGProps<SVGSVGElement> & { course?: CourseId }) {
  const fg = 'var(--on-brand)'
  const bg = 'var(--brand-500)'
  let art
  switch (course) {
    case 'chat':
      art = (
        <>
          <path d="M16 3C8.8 3 3 8.4 3 15c0 2.6.9 5 2.5 7L4 28l6.4-1.9c1.7.8 3.6 1.2 5.6 1.2 7.2 0 13-5.4 13-12S23.2 3 16 3Z" fill={bg} />
          <rect x="9.5" y="11" width="13" height="2.4" rx="1.2" fill={fg} />
          <rect x="9.5" y="16" width="8.5" height="2.4" rx="1.2" fill={fg} />
        </>
      )
      break
    case 'photo':
      art = (
        <>
          <rect x="3" y="3" width="26" height="26" rx="7" fill={bg} />
          <circle cx="21" cy="11" r="2.6" fill={fg} />
          <path d="M7 23.5 13 15l4.5 5.5 2.8-3.2L25 23.5Z" fill={fg} />
        </>
      )
      break
    case 'snap':
      art = (
        <>
          <circle cx="16" cy="17" r="12" fill={bg} />
          <rect x="13.5" y="2" width="5" height="3" rx="1.2" fill={bg} />
          <path d="M16 10v7l4.5 3" stroke={fg} strokeWidth="2.6" fill="none" />
          <path d="M16 8a9 9 0 0 1 9 9" stroke={fg} strokeWidth="2" strokeDasharray="2 3" fill="none" />
        </>
      )
      break
    case 'drive':
      art = (
        <>
          <path d="M9 26a6.5 6.5 0 0 1-.9-12.9A8.5 8.5 0 0 1 24.3 12 7 7 0 0 1 23.5 26Z" fill={bg} />
          <path d="M16 22v-8m-3.5 3.5L16 14l3.5 3.5" stroke={fg} strokeWidth="2.4" fill="none" />
        </>
      )
      break
    default:
      art = (
        <>
          <rect x="3" y="3" width="12" height="12" rx="3.5" fill="#1fa463" />
          <rect x="17" y="3" width="12" height="12" rx="3.5" fill="#e1306c" />
          <rect x="3" y="17" width="12" height="12" rx="3.5" fill="#f5d000" />
          <rect x="17" y="17" width="12" height="12" rx="3.5" fill="#0061fe" />
        </>
      )
  }
  return (
    <svg {...base(p)} viewBox="0 0 32 32" stroke="none">
      {art}
    </svg>
  )
}
export const IconApps = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></svg>
)
export const IconMenu = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
)
export const IconSearch = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
)
export const IconMoon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
)
export const IconSun = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
)
export const IconChevron = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="m9 6 6 6-6 6" /></svg>
)
export const IconCheck = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
)
export const IconClock = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
)
export const IconReplay = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5" /><path d="M4 4v4.5h4.5" /></svg>
)
export const IconPause = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M9 5v14M15 5v14" /></svg>
)
export const IconPlay = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M7 5v14l12-7Z" /></svg>
)
export const IconClose = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
