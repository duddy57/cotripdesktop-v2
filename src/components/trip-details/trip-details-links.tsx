import { Link2, Plus } from 'lucide-react'
import { Button } from '../ui/button'
import { GetAllLinks200 } from '@/generated'
import { CreateLinkModal } from '../create-link-modal'

interface TripDetailsLinksProps {
  links: GetAllLinks200
  tripId: string
}

export function TripDetailsLinks({ links, tripId }: TripDetailsLinksProps) {
  return (
    <div className="space-y-6">
      <h2 className="font-semibold text-xl">Links importantes</h2>

      <div className="space-y-5">
        {links.map((link) => (
          <div key={link.id} className="flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="block font-medium text-zinc-100">{link.title}</span>
              <a
                href={link.url}
                className="block text-xs text-zinc-400 truncate hover:text-zinc-200"
              >
                {link.url}
              </a>
            </div>

            <Link2 className="text-zinc-400 size-5 shrink-0" />
          </div>
        ))}
      </div>

      <CreateLinkModal
        buttonLabel="Cadastrar novo Link"
        buttonVariants="default"
        description="Adicione um novo link, como reserva do AirBnB, shows, etc..."
        title="Adicionar um link"
        tripId={tripId}
        className="w-full font-bold"
      />
    </div>
  )
}
