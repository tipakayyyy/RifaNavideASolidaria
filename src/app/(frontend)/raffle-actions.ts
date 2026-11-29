'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export type ReservationResult = {
  success: boolean
  message: string
}

export async function reserveRaffleNumber(input: {
  raffleNumber: number
  participantName: string
  phone: string
}): Promise<ReservationResult> {
  const raffleNumber = Number(input.raffleNumber)
  const participantName = input.participantName.trim()
  const phone = input.phone.replace(/[^\d+]/g, '')

  if (!Number.isInteger(raffleNumber) || raffleNumber < 1 || raffleNumber > 100) {
    return { success: false, message: 'Elige un número válido entre 1 y 100.' }
  }

  if (participantName.length < 3 || participantName.length > 100) {
    return { success: false, message: 'Ingresa tu nombre y apellido.' }
  }

  if (!/^\+?\d{8,15}$/.test(phone)) {
    return { success: false, message: 'Ingresa un número de WhatsApp válido.' }
  }

  const payload = await getPayload({ config })

  try {
    await payload.create({
      collection: 'raffle-reservations',
      data: {
        raffleNumber,
        participantName,
        phone,
        paymentStatus: 'pending',
      },
      draft: false,
      overrideAccess: false,
    })

    return {
      success: true,
      message: `El número ${String(raffleNumber).padStart(2, '0')} quedó reservado. Te contactaremos por WhatsApp para confirmar el pago.`,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message.toLowerCase() : ''
    if (message.includes('unique') || message.includes('duplicate')) {
      return { success: false, message: 'Ese número acaba de ser reservado. Elige otro disponible.' }
    }

    return { success: false, message: 'No pudimos completar la reserva. Inténtalo nuevamente.' }
  }
}
