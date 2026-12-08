import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Our Work | Development, Branding & Creative — HYNOX',
  description: 'Browse HYNOX website, Shopify, app and software projects, alongside branding, photography, video and marketing work.',
}

export default function Page() {
  return <SitePage view="work" />
}
