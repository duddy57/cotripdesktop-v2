import ky from 'ky'

export const api = ky.create({
  prefixUrl: 'https://cotripapi.onrender.com',
  credentials: 'include',
})