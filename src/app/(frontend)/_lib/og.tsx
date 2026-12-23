import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

// The picture shown when a page is shared on LinkedIn, X, Slack and the like:
// the brand on navy with an amber label and the page's title.
export const ogSize = { width: 1200, height: 630 }

// The site's heading font (Plus Jakarta Sans Bold, SIL Open Font License: assets/fonts/OFL.txt).
let font: Promise<Buffer> | undefined
const headingFont = () => (font ??= readFile(join(process.cwd(), 'assets/fonts/PlusJakartaSans-Bold.woff')))

export async function ogImage({ brand, kick, title }: { brand: string; kick: string; title: string }) {
  const short = title.length > 110 ? `${title.slice(0, 107).trimEnd()}…` : title
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: '72px 80px', background: '#0d1b33', color: '#ffffff', fontFamily: 'Jakarta',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: '#f2a516' }} />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>{brand}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#f2a516', textTransform: 'uppercase', letterSpacing: 2 }}>{kick}</div>
          <div style={{ fontSize: short.length > 60 ? 58 : 72, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5 }}>{short}</div>
        </div>
        <div style={{ display: 'flex', height: 10, width: 160, borderRadius: 5, background: '#f2a516' }} />
      </div>
    ),
    { ...ogSize, fonts: [{ name: 'Jakarta', data: await headingFont(), weight: 700, style: 'normal' }] },
  )
}
