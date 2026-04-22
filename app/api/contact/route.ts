import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  nombre: z.string().min(2).max(100),
  apellido: z.string().min(2).max(100),
  empresa: z.string().max(200).optional(),
  correo: z.string().email(),
  telefono: z.string().max(20).optional(),
  mensaje: z.string().min(10).max(2000),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = contactSchema.parse(body)

    // TODO: Integrar con servicio de email (Resend, SendGrid, etc.)
    console.log('Nuevo contacto:', data)

    return NextResponse.json(
      { success: true, message: 'Mensaje recibido. Te contactaremos pronto.' },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Datos inválidos', errors: error.issues },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { success: false, message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
