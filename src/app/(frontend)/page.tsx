import config from '@payload-config'
import { connection } from 'next/server'
import { getPayload } from 'payload'
import RaffleLanding from '@/components/RaffleLanding'

export default async function HomePage() {
  await connection()
  const payload = await getPayload({ config })
  const reservations = await payload.find({
    collection: 'raffle-reservations',
    depth: 0,
    limit: 100,
    overrideAccess: true,
    pagination: false,
    select: {
      raffleNumber: true,
    },
    where: {
      paymentStatus: {
        not_equals: 'cancelled',
      },
    },
  })

  const unavailableNumbers = reservations.docs
    .map((reservation) => reservation.raffleNumber)
    .filter((number): number is number => typeof number === 'number')

  return <RaffleLanding unavailableNumbers={unavailableNumbers} />
}
