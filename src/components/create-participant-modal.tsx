import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { Mail, Plus, User } from 'lucide-react'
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
import { useInviteNewParticipants } from '@/generated'
import { addParticipantSchema } from '@/utils/schemas'
import { Button } from './ui/button'
import { Form, FormControl, FormField, FormItem, FormMessage } from './ui/form'
import { InputGroup, InputGroupAddon, InputGroupInput } from './ui/input-group'

interface CreateParticipantModalProps {
  buttonLabel: string
  title: string
  description: string
  buttonVariants: 'outline' | 'default' | 'secondary' | 'ghost' | 'link' | 'destructive'
  tripId: string
  className?: string
}

export function CreateParticipantModal({
  buttonLabel,
  buttonVariants = 'outline',
  title,
  description,
  tripId,
  className
}: CreateParticipantModalProps) {
  const [open, setOpen] = useState(false)

  const q = useQueryClient()

  const { mutate: invitePart, isPending } = useInviteNewParticipants({
    mutation: {
      onSuccess: () => {
        toast.success('Convite enviado com sucesso!')
        q.invalidateQueries({ queryKey: ['rip-guests'] })
        form.reset()
        setOpen(false)
      },
      onError: (error) => {
        toast.error('Erro ao enviar convite. Tente novamente.')
        console.error('Error creating in:', error)
      }
    }
  })

  const form = useForm<z.infer<typeof addParticipantSchema>>({
    resolver: zodResolver(addParticipantSchema),
    defaultValues: {
      name: '',
      email: ''
    }
  })

  function onSubmit(values: z.infer<typeof addParticipantSchema>) {
    try {
      invitePart({
        tripId: tripId,
        data: {
          name: values.name,
          email: values.email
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
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput placeholder="Para onde iremos?" type="text" {...field} />
                        <InputGroupAddon>
                          <User />
                        </InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput placeholder="Para onde iremos?" type="text" {...field} />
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
                {isPending ? 'Convidando...' : 'Convidar'}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
