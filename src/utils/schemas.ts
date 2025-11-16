import { url } from 'node:inspector/promises'
import { z } from 'zod'

export const createTripSchema = z
  .object({
    country: z.string().min(2, 'País é obrigatório'),
    city: z.string().min(2, 'Cidade é obrigatória'),
    startAt: z.date({ error: 'Data de início é obrigatória' }),
    endAt: z.date({
      error: 'Data de término é obrigatória'
    }),
    participants: z.string().min(1, 'Participantes são obrigatórios'),
    ownerName: z.string().min(2, 'Nome do organizador é obrigatório'),
    ownerEmail: z.email('Email inválido')
  })
  .refine((data) => data.endAt > data.startAt, {
    message: 'Data de término deve ser posterior à data de início',
    path: ['endAt']
  })

export const addParticipantSchema = z.object({
  name: z.string().min(1),
  email: z.email('Email inválido')
})

export const createLinkSchema = z.object({
  title: z.string().min(1),
  url: z.string('URL inválida')
})

export const createActivityModel = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.date().min(new Date(), 'Data inválida')
})

export const createActivitySchema = z.object({
  title: z.string().min(1),
  occursAt: z.date().min(new Date(), 'Data inválida')
})
