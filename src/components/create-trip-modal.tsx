import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { CalendarIcon, Mail, MapPin, Plus, Users } from 'lucide-react'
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
import { useCreateTrip } from '@/generated'
import { cn } from '@/lib/utils'
import { createTripSchema } from '@/utils/schemas'
import { Button } from './ui/button'
import { Calendar } from './ui/calendar'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form'
import { InputGroup, InputGroupAddon, InputGroupInput } from './ui/input-group'
import LocationSelector from './ui/location-input'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import { ptBR } from 'date-fns/locale'

interface CreateTripModalProps {
  buttonLabel: string
  title: string
  description: string
  buttonVariants: 'outline' | 'default' | 'secondary' | 'ghost' | 'link' | 'destructive'
}

export function CreateTripModal({
  buttonLabel,
  buttonVariants = 'outline',
  title,
  description
}: CreateTripModalProps) {
  const [open, setOpen] = useState(false)

  const q = useQueryClient()

  const { mutate: createTrip, isPending } = useCreateTrip({
    mutation: {
      onSuccess: () => {
        toast.success('Viagem criada com sucesso!')
        q.invalidateQueries({ queryKey: ['trips'] })
        form.reset()
        setOpen(false)
      },
      onError: (error) => {
        toast.error('Erro ao criar viagem. Tente novamente.')
        console.error('Error creating trip:', error)
      }
    }
  })

  const form = useForm<z.infer<typeof createTripSchema>>({
    resolver: zodResolver(createTripSchema),
    defaultValues: {
      country: '',
      city: '',
      participants: '',
      ownerName: '',
      ownerEmail: localStorage.getItem('email') || ''
    }
  })

  function onSubmit(values: z.infer<typeof createTripSchema>) {
    try {
      const destination = `${values.city}, ${values.country}`

      // Convert participants string to array of emails
      const emailsToInvite = values.participants
        .split(',')
        .map((email) => email.trim())
        .filter((email) => email.length > 0)

      createTrip({
        data: {
          destination,
          start_at: values.startAt.toISOString(),
          end_at: values.endAt.toISOString(),
          emails_to_invite: emailsToInvite,
          owner_name: values.ownerName,
          owner_email: values.ownerEmail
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
        <Button variant={buttonVariants}>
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
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput placeholder="Para onde iremos?" type="text" {...field} />
                        <InputGroupAddon>
                          <MapPin />
                        </InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="country"
                render={() => (
                  <FormItem>
                    <FormControl>
                      <LocationSelector
                        placeholder="Selecione o pais"
                        onCountryChange={(country) => {
                          form.setValue('country', country?.name || '')
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="startAt"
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

                <FormField
                  control={form.control}
                  name="endAt"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data de término</FormLabel>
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
              </div>

              <FormField
                control={form.control}
                name="participants"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Participantes</FormLabel>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput placeholder="Quem ira conosco?" type="text" {...field} />
                        <InputGroupAddon>
                          <Users />
                        </InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ownerName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput
                          placeholder="Quem é o organizador?"
                          type="text"
                          {...field}
                        />
                        <InputGroupAddon>
                          <Users />
                        </InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ownerEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput
                          disabled
                          placeholder="email@exemplo.com"
                          type="email"
                          {...field}
                        />
                        <InputGroupAddon>
                          <Mail />
                        </InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? 'Criando...' : 'Criar Viagem'}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
