import { IconFolderCode } from '@tabler/icons-react'
import { ArrowUpRightIcon } from 'lucide-react'
import { useGetTripsByEmail } from '@/generated'
import { CreateTripModal } from '../create-trip-modal'
import { Button } from '../ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '../ui/empty'
import { Skeleton } from '../ui/skeleton'
import { TripHomeCards } from './trip-card'
import { Separator } from '../ui/separator'

interface TripHomeProps {
  email: string
  onViewDetails: (tripId: string) => void
}

export function TripHome({ email, onViewDetails }: TripHomeProps) {
  const { data, isLoading } = useGetTripsByEmail(
    {
      email
    },
    {
      query: {
        queryKey: ['trips']
      }
    }
  )

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-screen w-screen">
        <Skeleton className="h-5 w-[100px] rounded-full" />
      </div>
    )

  return (
    <div className="h-screen w-screen bg-zinc-950">
      <div className="flex items-center w-full p-6 justify-between">
        <span className="text-xl font-bold">Viagens</span>
        <CreateTripModal
          buttonLabel="Criar viagem"
          buttonVariants="secondary"
          description="Crie uma nova viagem com seus amigos"
          title="Criar viagem"
        />
      </div>

      <Separator />

      {data?.length ? (
        <TripHomeCards trips={data} onViewDetails={onViewDetails} />
      ) : (
        <div className="items-center justify-center flex flex-col">
          <Empty className="mt-20">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconFolderCode />
              </EmptyMedia>
              <EmptyTitle>Nenhuma viagem encontrada</EmptyTitle>
              <EmptyDescription>Crie ou importe uma viagem para começar</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <CreateTripModal
                buttonLabel="Criar viagem"
                buttonVariants="default"
                description="Crie uma viagem com um nome e uma data de início"
                title="Crie uma viagem"
              />
            </EmptyContent>
            <Button variant="link" asChild className="text-muted-foreground" size="sm">
              <button type="button">
                Saber mais <ArrowUpRightIcon />
              </button>
            </Button>
          </Empty>
        </div>
      )}
    </div>
  )
}
