import { api } from "./client";

export type TripByIdUserResponse = {
  id: string
  userOwnerId: string,
  title: string,
  destination: string
  startDate: Date
  endDate: Date
}


export async function GetByIdUserTrip({tripId}: {tripId: string}) {
  const response = await api.post(`app/Trips/details/${tripId}`).json<TripByIdUserResponse>()
  return {
    trips: response
  }
}