import { notFound, redirect } from 'next/navigation'
import SitePage from '@/components/site-page'
import ServiceProjects from '@/components/service-projects'
import { services } from '@/lib/services'

export function generateStaticParams() {
  return services.filter(item => ['web-development', 'app-development', 'software-development', 'shopify-development'].includes(item.slug)).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find(item => item.slug === slug)
  return { title: service ? `${service.title} | HYNOX` : 'Service not found | HYNOX', description: service?.intro }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find(item => item.slug === slug)
  if (!service) notFound()
  if (['branding', 'social-media-marketing', 'photography-videography'].includes(slug)) redirect('/branding')
  return <SitePage view="service-detail"><ServiceProjects service={service} /></SitePage>
}
