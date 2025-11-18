import Avatar from 'boring-avatars'
import type { ListByTrip200 } from '@/generated'

interface TripDetailsGuestsProps {
  guests: ListByTrip200
}

export function TripDetailsGuests({ guests }: TripDetailsGuestsProps) {
  return (
    <div className="space-y-6">
      <h2 className="font-semibold text-xl">Participantes</h2>

      {guests.map((guest) => (
        <div key={guest.id} className="flex items-center space-x-4">
          <Avatar name={guest.name} variant="beam" />
          <div className="flex-1">
            <div className="text-sm font-medium">{guest.name}</div>
            <div className="text-sm text-zinc-500">{guest.email}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
