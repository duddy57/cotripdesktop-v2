import { Calendar, MapPin } from 'lucide-react'
import { Button } from '../ui/button'
import { format } from 'date-fns'

interface TripDetailsHeaderProps {
  destination: string
  startDate: Date
  endDate: Date
}

export function TripDetailsHeader({ destination, startDate, endDate }: TripDetailsHeaderProps) {
  return (
    <div className="px-4 h-16 rounded-xl bg-zinc-900 shadow flex items-center justify-between">
      <div className="flex items-center gap-2">
        <MapPin className="size-5 text-zinc-400" />
        <span className="text-lg text-zinc-100">{destination}</span>
      </div>
      <div className="flex flex-row items-center gap-4">
        <div className="flex items-center gap-2 w-auto flex-row ">
          <Calendar className="size-5 text-zinc-400" />
          <span className="text-lg text-zinc-100">
            {format(startDate, 'dd/MM/yyyy')} a {format(endDate, 'dd/MM/yyyy')}
          </span>
        </div>

        <div className="w-px h-6 bg-zinc-800" />

        <Button>Alterar dados</Button>
      </div>
    </div>
  )
}
