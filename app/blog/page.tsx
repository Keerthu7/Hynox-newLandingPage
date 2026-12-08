import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Blog | Technology, Branding & Growth — HYNOX',
  description: 'Explore HYNOX articles on web development, e-commerce, business automation, mobile apps and digital marketing.',
}

export default function Page() {
  return <SitePage view="blog" />
}
