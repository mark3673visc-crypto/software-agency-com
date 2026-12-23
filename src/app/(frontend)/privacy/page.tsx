import { TextPage, getTextPage } from '../_components/TextPage'

export const revalidate = 60

export async function generateMetadata() {
  const page = await getTextPage('privacy')
  return { title: page?.title ?? 'Privacy policy', description: page?.intro ?? undefined, alternates: { canonical: '/privacy' } }
}

export default function Page() {
  return <TextPage slug="privacy" />
}
