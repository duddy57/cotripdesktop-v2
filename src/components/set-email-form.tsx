import { useState } from 'react'

export function SetEmailForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      localStorage.setItem('email', email)
      window.location.reload()
    } catch (error) {
      setError('Failed to set email')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email:
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <button type="submit">Set Email</button>
      {error && <p>{error}</p>}
    </form>
  )
}
