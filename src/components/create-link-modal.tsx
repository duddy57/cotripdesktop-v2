import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { MapPin, Plus } from 'lucide-react'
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
import { useCreateNewLink } from '@/generated'
import { createLinkSchema } from '@/utils/schemas'
import { Button } from './ui/button'
import { Form, FormControl, FormField, FormItem, FormMessage } from './ui/form'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from './ui/input-group'

interface CreateTripModalProps {
  buttonLabel: string
  title: string
  description: string
  buttonVariants: 'outline' | 'default' | 'secondary' | 'ghost' | 'link' | 'destructive'
  tripId: string
  className?: string
}

export function CreateLinkModal({
  buttonLabel,
  buttonVariants = 'outline',
  title,
  description,
  tripId,
  className
}: CreateTripModalProps) {
  const [open, setOpen] = useState(false)

  const q = useQueryClient()

  const { mutate: createLink, isPending } = useCreateNewLink({
    mutation: {
      onSuccess: () => {
        toast.success('Link adicionado com sucesso!')
        q.invalidateQueries({ queryKey: ['trip-links'] })
        form.reset()
        setOpen(false)
      },
      onError: (error) => {
        toast.error('Erro ao adicionar link. Tente novamente.')
        console.error('Error creating adicionar:', error)
      }
    }
  })

  const form = useForm<z.infer<typeof createLinkSchema>>({
    resolver: zodResolver(createLinkSchema),
    defaultValues: {
      title: '',
      url: ''
    }
  })

  function onSubmit(values: z.infer<typeof createLinkSchema>) {
    try {
      createLink({
        tripId,
        data: {
          title: values.title,
          url:
            values.url.includes('http') || values.url.includes('https')
              ? values.url
              : `https://${values.url}`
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
                  <FormItem>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput
                          placeholder="Qual o nome do link?"
                          type="text"
                          {...field}
                        />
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
                name="url"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <InputGroup>
                        <InputGroupInput
                          placeholder="example.com(URL do link)"
                          className="pl-1!"
                          {...field}
                        />
                        <InputGroupAddon>
                          <InputGroupText>https://</InputGroupText>
                        </InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? 'Adicionando...' : 'Adicionar'}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
