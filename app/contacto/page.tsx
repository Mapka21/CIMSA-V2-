import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ContactoContent } from '@/components/contact/contacto-content'

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contacta a CIMSA Construcciones Industriales en Apodaca, Nuevo León. Llámanos o escríbenos — respondemos en menos de 24 horas.',
}

export default function ContactoPage() {
  return (
    <>
      <Navigation />
      <main>
        <ContactoContent />
      </main>
      <Footer />
    </>
  )
}
