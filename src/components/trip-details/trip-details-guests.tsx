import Avatar from 'boring-avatars'
import type { GetAllParticipants200 } from '@/generated'
import { CreateActivityModal } from '../create-activity-modal'
import { CreateParticipantModal } from '../create-participant-modal'

interface TripDetailsGuestsProps {
  guests: GetAllParticipants200
  tripId: string
}

export function TripDetailsGuests({ guests, tripId }: TripDetailsGuestsProps) {
  return (
    <div className="space-y-4">
      {guests.map((guest) => (
        <div key={guest.id} className="flex items-center space-x-4">
          <Avatar name={guest.name} variant="beam" />
          <div className="flex-1">
            <div className="text-sm font-medium">{guest.name}</div>
            <div className="text-sm text-zinc-500">{guest.email}</div>
          </div>
        </div>
      ))}
      <CreateParticipantModal
        buttonLabel="Convidar"
        buttonVariants="secondary"
        title="Convide um novo participante"
        tripId={tripId}
        className="w-full font-bold"
        description="Envie um convite para um novo participante"
      />
    </div>
  )
}
