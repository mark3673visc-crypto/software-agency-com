import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

// Renders text written in the admin's rich text editor.
export function RichText({ data }: { data?: unknown }) {
  if (!data || typeof data !== 'object' || !('root' in data)) return null
  return <LexicalRichText data={data as SerializedEditorState} className="prose" />
}

// True when a rich text field has at least one word in it.
export function hasText(data: unknown): boolean {
  const walk = (n: { text?: string; children?: unknown[] }): boolean =>
    Boolean(n.text?.trim()) || (n.children ?? []).some((c) => walk(c as { text?: string; children?: unknown[] }))
  return !!data && typeof data === 'object' && 'root' in data && walk((data as { root: { children?: unknown[] } }).root)
}
