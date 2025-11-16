import { MapIcon, PinIcon } from 'lucide-react'
import type { GetTripsByEmail200 } from '@/generated'
import { Button } from '../ui/button'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemMedia,
  ItemTitle
} from '../ui/item'
import { format } from 'date-fns'

interface TripCardProps {
  trips: GetTripsByEmail200
  onViewDetails: (tripId: string) => void
}

export function TripHomeCards({ trips, onViewDetails }: TripCardProps) {
  return (
    <div className=" w-full grid grid-cols-3 gap-4 p-4 bg-zinc-950">
      <ItemGroup>
        {trips.map((t) => (
          <Item key={t.id} variant="outline" role="button">
            <ItemMedia variant="icon">
              <MapIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{t.destination}</ItemTitle>
              <ItemDescription>
                {t.startAt && format(t.startAt, 'dd/MM/yyyy')} ate{' '}
                {t.endAt && format(t.endAt, 'dd/MM/yyyy')}
              </ItemDescription>
              <ItemFooter>
                <Button
                  variant="link"
                  className="p-0 h-auto"
                  onClick={() => t.id && onViewDetails(t.id)}
                >
                  Ver detalhes
                </Button>
              </ItemFooter>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
