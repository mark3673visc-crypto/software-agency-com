import { TextPage, getTextPage } from '../_components/TextPage'

export const revalidate = 60

export async function generateMetadata() {
  const page = await getTextPage('terms')
  return { title: page?.title ?? 'Terms of use', description: page?.intro ?? undefined, alternates: { canonical: '/terms' } }
}

export default function Page() {
  return <TextPage slug="terms" />
}
