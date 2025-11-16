import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { CalendarIcon, MapPin, Plus } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import type { z } from 'zod'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { useCreateNewActivity, useCreateTrip } from '@/generated'
import { cn } from '@/lib/utils'
import { createActivitySchema, createTripSchema } from '@/utils/schemas'
import { Button } from './ui/button'
import { Calendar } from './ui/calendar'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form'
import { Input } from './ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from './ui/input-group'
import LocationSelector from './ui/location-input'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import { ptBR } from 'date-fns/locale'

interface CreateActivityModalProps {
  buttonLabel: string
  title: string
  description: string
  buttonVariants: 'outline' | 'default' | 'secondary' | 'ghost' | 'link' | 'destructive'
  tripId: string
  className?: string
}

export function CreateActivityModal({
  buttonLabel,
  buttonVariants = 'outline',
  title,
  description,
  tripId,
  className
}: CreateActivityModalProps) {
  const [open, setOpen] = useState(false)

  const q = useQueryClient()

  const { mutate: createActivity, isPending } = useCreateNewActivity({
    mutation: {
      onSuccess: () => {
        toast.success('Atividade criada com sucesso!')
        q.invalidateQueries({ queryKey: ['trip-activity'] })
        form.reset()
        setOpen(false)
      },
      onError: (error) => {
        toast.error('Erro ao criar atividade. Tente novamente.')
        console.error('Error creating trip:', error)
      }
    }
  })

  const form = useForm<z.infer<typeof createActivitySchema>>({
    resolver: zodResolver(createActivitySchema),
    defaultValues: {
      title: ''
    }
  })

  function onSubmit(values: z.infer<typeof createActivitySchema>) {
    try {
      createActivity({
        tripId,
        data: {
          occurs_at: values.occursAt.toISOString(),
          title: values.title
        }
      })
    } catch (error) {
      console.error('Form submission error', error)
      toast.error('Falha ao submeter o formulário. Tente novamente.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={buttonVariants} className={className}>
          <Plus className="mr-2 h-4 w-4" />
          {buttonLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormControl>
                      <Input placeholder="Título da atividade" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="occursAt"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Data de início</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Selecione</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                          locale={ptBR}
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? 'Criando...' : 'Criar atividade'}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
