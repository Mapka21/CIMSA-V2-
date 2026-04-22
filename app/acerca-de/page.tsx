import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { NosotrosContent } from '@/components/about/nosotros-content'

export const metadata: Metadata = {
  title: 'Nosotros',
  description:
    'Conoce a CIMSA Construcciones Industriales — 20 años construyendo el norte y la República Mexicana con calidad, integridad e innovación. $230M+ facturados, 45+ proyectos.',
}

export default function AcercaDePage() {
  return (
    <>
      <Navigation />
      <main>
        <NosotrosContent />
      </main>
      <Footer />
    </>
  )
}
