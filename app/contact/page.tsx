import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Contact HYNOX | Discuss Your Project',
  description: 'Contact HYNOX for website development, custom software, branding, photography and videography. Find our Coimbatore office, call or email our team, or send a project enquiry on WhatsApp.',
}

export default function Page() {
  return <SitePage view="contact" />
}
