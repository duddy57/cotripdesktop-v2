import { useState } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { SetEmailForm } from './components/set-email-form'
import { ThemeProvider } from './components/theme-provider'
import { TripHome } from './components/trip-home'
import { TripDetailsPage } from './components/trip-details'
import { Toaster } from './components/ui/sonner'
import { queryClient } from './lib/react-query'
import '../src/App.css'
import { LogoutButton } from './components/logout-button'

export function App() {
  const email = localStorage.getItem('email')
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null)

  const handleViewTripDetails = (tripId: string) => {
    setSelectedTripId(tripId)
  }

  const handleBackToList = () => {
    setSelectedTripId(null)
  }

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <QueryClientProvider client={queryClient}>
        <Toaster />
        {email ? (
          <>
            {selectedTripId ? (
              <TripDetailsPage tripId={selectedTripId} onNavigateBack={handleBackToList} />
            ) : (
              <TripHome email={email} onViewDetails={handleViewTripDetails} />
            )}
            <LogoutButton />
          </>
        ) : (
          <SetEmailForm />
        )}
      </QueryClientProvider>
    </ThemeProvider>
  )
}
