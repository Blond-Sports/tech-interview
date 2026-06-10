import type { AccreditationRequest, Event } from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

export async function getAccreditations(eventId: string): Promise<AccreditationRequest[]> {
  const res = await fetch(`${API_URL}/accreditations?eventId=${eventId}`, {
    cache: 'no-store',
  })
  if (!res.ok) throw new Error('Failed to fetch accreditations')
  return res.json()
}

export async function getEvent(eventId: string): Promise<Event> {
  const res = await fetch(`${API_URL}/events/${eventId}`, {
    cache: 'no-store',
  })
  if (!res.ok) throw new Error('Failed to fetch event')
  return res.json()
}

export async function approveAccreditation(id: string): Promise<AccreditationRequest> {
  const res = await fetch(`${API_URL}/accreditations/${id}/approve`, {
    method: 'PATCH',
    cache: 'no-store',
  })
  if (!res.ok) throw new Error('Failed to approve accreditation')
  return res.json()
}
