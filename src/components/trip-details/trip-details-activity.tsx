import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { CircleCheck } from 'lucide-react'
import type { GetAllActivities200 } from '@/generated'

interface TripDetailsActivityProps {
  activities: GetAllActivities200
}

export function TripDetailsActivity({ activities }: TripDetailsActivityProps) {
  return (
    <div className="space-y-8">
      {activities.map((category) => {
        return (
          <div key={category.id} className="space-y-2.5">
            <div className="flex gap-2 items-baseline">
              {category.occurs_at && (
                <span className="text-xl text-zinc-300 font-semibold">
                  Dia {format(category.occurs_at, 'd')}
                </span>
              )}
              {category.occurs_at && (
                <span className="text-xs text-zinc-500">
                  {format(category.occurs_at, 'EEEE', { locale: ptBR })}
                </span>
              )}
            </div>
            <div key={category.id} className="space-y-2.5">
              <div className="px-4 py-2.5 bg-zinc-900 rounded-xl shadow-shape flex items-center gap-3">
                <CircleCheck className="size-5 text-lime-300" />
                <span className="text-zinc-100">{category.title}</span>
                <span className="text-zinc-400 text-sm ml-auto">
                  {category.occurs_at && (
                    <span className="text-xl text-zinc-300 font-semibold">
                      {format(category.occurs_at, 'HH:mm')}h
                    </span>
                  )}
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
