import { TripDetailsHeader } from './trip-detail-header'
import { Button } from '../ui/button'
import { ArrowLeftIcon } from 'lucide-react'

import { Skeleton } from '../ui/skeleton'
import { CreateActivityModal } from '../create-activity-modal'
import { TripDetailsActivity } from './trip-details-activity'
import { TripDetailsLinks } from './trip-details-links'
import { TripDetailsGuests } from './trip-details-guests'
import { useGetAllActivities, useGetAllLinks, useGetTripDetails, useListByTrip } from '@/generated'

interface TripDetailsPageProps {
  tripId: string
  onNavigateBack: () => void
}

export function TripDetailsPage({ tripId, onNavigateBack }: TripDetailsPageProps) {
  const { data: trips, isLoading } = useGetTripDetails(
    {
      tripId
    },
    {
      query: {
        queryKey: ['trip-details']
      }
    }
  )

  const { data: activities, isLoading: activitiesLoading } = useGetAllActivities(
    {
      tripId
    },
    {
      query: {
        queryKey: ['trip-activity']
      }
    }
  )

  const { data: links, isLoading: linksLoading } = useGetAllLinks(
    {
      tripId
    },
    {
      query: {
        queryKey: ['trip-links']
      }
    }
  )

  const { data: guests, isLoading: guestsLoading } = useListByTrip(
    {
      tripId
    },
    {
      query: {
        queryKey: ['trip-guests']
      }
    }
  )

  if (isLoading || activitiesLoading || linksLoading || guestsLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Skeleton className="h-64 w-full max-w-6xl" />
      </div>
    )

  return (
    <div className="max-w-6xl px-6 py-10 mx-auto space-y-8">
      <Button variant="ghost" onClick={onNavigateBack} className="mb-6">
        <ArrowLeftIcon className="mr-2 h-4 w-4" />
        Voltar para viagens
      </Button>

      <TripDetailsHeader
        destination={trips?.destination || 'Rio de Janeiro, Brasil'}
        startDate={new Date(trips?.startAt || new Date())}
        endDate={new Date(trips?.endAt || new Date())}
      />

      <main className="flex gap-16 px-4">
        <div className="flex-1 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-semibold">Atividades</h2>

            <CreateActivityModal
              tripId={tripId}
              buttonLabel="Adicionar atividade"
              buttonVariants="outline"
              description="Adicione uma atividade para realizar na viagem"
              title="Adicione uma viagem"
            />
          </div>

          <TripDetailsActivity activities={activities || []} />
        </div>

        <div className="w-80 space-y-6">
          <TripDetailsLinks tripId={tripId} links={links || []} />

          <div className="w-full h-px bg-zinc-800" />

          <TripDetailsGuests guests={guests || []} />
        </div>
      </main>
    </div>
  )
}
