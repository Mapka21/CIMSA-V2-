import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ProyectosGallery } from '@/components/projects/proyectos-gallery'

export const metadata: Metadata = {
  title: 'Proyectos',
  description:
    'Portafolio completo de CIMSA — 45 proyectos de construcción industrial, comercial, corporativa, residencial y eléctrica en toda la República Mexicana.',
}

export default function ClientesProyectosPage() {
  return (
    <>
      <Navigation />
      <main>
        <ProyectosGallery />
      </main>
      <Footer />
    </>
  )
}
