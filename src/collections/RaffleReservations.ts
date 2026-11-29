import type { Access, CollectionConfig, FieldAccess } from 'payload'

const isPayloadAdmin: Access = ({ req }) => req.user?.collection === 'admins'
const isPayloadAdminField: FieldAccess = ({ req }) => req.user?.collection === 'admins'

export const RaffleReservations: CollectionConfig = {
  slug: 'raffle-reservations',
  labels: {
    singular: 'Reserva de rifa',
    plural: 'Reservas de rifa',
  },
  access: {
    create: () => true,
    delete: isPayloadAdmin,
    read: isPayloadAdmin,
    update: isPayloadAdmin,
  },
  admin: {
    group: 'Rifa solidaria',
    useAsTitle: 'raffleNumber',
    defaultColumns: ['raffleNumber', 'participantName', 'phone', 'paymentStatus', 'createdAt'],
    description: 'Gestiona los números reservados y confirma los pagos recibidos.',
  },
  fields: [
    {
      name: 'raffleNumber',
      label: 'Número de rifa',
      type: 'number',
      required: true,
      unique: true,
      index: true,
      min: 1,
      max: 100,
    },
    {
      name: 'participantName',
      label: 'Nombre y apellido',
      type: 'text',
      required: true,
      maxLength: 100,
      access: {
        read: isPayloadAdminField,
        update: isPayloadAdminField,
      },
    },
    {
      name: 'phone',
      label: 'WhatsApp',
      type: 'text',
      required: true,
      maxLength: 20,
      access: {
        read: isPayloadAdminField,
        update: isPayloadAdminField,
      },
    },
    {
      name: 'paymentStatus',
      label: 'Estado del pago',
      type: 'select',
      defaultValue: 'pending',
      required: true,
      options: [
        { label: 'Pendiente', value: 'pending' },
        { label: 'Pagado', value: 'paid' },
        { label: 'Cancelado', value: 'cancelled' },
      ],
      admin: {
        position: 'sidebar',
      },
      access: {
        create: () => false,
        read: isPayloadAdminField,
        update: isPayloadAdminField,
      },
    },
    {
      name: 'internalNotes',
      label: 'Notas internas',
      type: 'textarea',
      access: {
        create: () => false,
        read: isPayloadAdminField,
        update: isPayloadAdminField,
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation === 'create') {
          data.paymentStatus = 'pending'
        }
        return data
      },
    ],
  },
  timestamps: true,
  versions: false,
}
