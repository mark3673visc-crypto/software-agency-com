import type { ReactNode } from 'react'

export function PageIntro({ kick, title, lead, children }: { kick: string; title: string; lead?: string | null; children?: ReactNode }) {
  return (
    <div className="dark">
    <section className="wrap page-intro">
      <p className="kick">{kick}</p>
      <h1 className="h page-title">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </section>
    </div>
  )
}
