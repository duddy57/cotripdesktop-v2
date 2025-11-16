import { api } from "./client";

export type TripUserResponse = {
  id: string
  userOwnerId: string,
  title: string,
  destination: string
  startDate: Date
  endDate: Date
}


export async function GetUserTrips() {
  const response = await api.post('app/Trips/listTrips').json<TripUserResponse[]>()
  return {
    trips: response
  }
}