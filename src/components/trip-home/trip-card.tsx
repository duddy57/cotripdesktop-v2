import { MapIcon } from 'lucide-react'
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
    <div className="w-full flex my-4 gap-4 p-6 bg-background">
      <ItemGroup>
        {trips.map((t) => (
          <Item
            key={t.id}
            variant="outline"
            role="button"
            className="transition-all hover:shadow-md hover:border-primary/50 my-4 w-full"
          >
            <ItemMedia variant="icon" className="bg-primary/10 text-primary">
              <MapIcon className="w-5 h-5" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="font-semibold text-lg">{t.destination}</ItemTitle>
              <ItemDescription className="text-muted-foreground">
                {t.startAt && format(t.startAt, 'dd/MM/yyyy')} até{' '}
                {t.endAt && format(t.endAt, 'dd/MM/yyyy')}
              </ItemDescription>
              <ItemFooter>
                <Button
                  variant="link"
                  className="p-0 h-auto text-primary hover:text-primary/80 transition-colors"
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
