import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Case Studies | Client Projects — HYNOX',
  description: 'Explore HYNOX projects in e-commerce, business automation, applications and performance marketing.',
}

export default function Page() {
  return <SitePage view="case-studies" />
}
