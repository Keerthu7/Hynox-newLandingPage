import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Careers at HYNOX | Jobs & Internships',
  description: 'Explore hybrid internships and full-time opportunities in software development, design, marketing and business development at HYNOX.',
}

export default function Page() {
  return <SitePage view="careers" />
}
