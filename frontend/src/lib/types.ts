export type AccreditationStatus = 'pending' | 'approved' | 'rejected'

export interface Person {
  id: string
  firstName: string
  lastName: string
  photoUrl: string | null
}

export interface Organization {
  id: string
  name: string
}

export interface AccreditationRequest {
  id: string
  eventId: string
  person: Person
  organization: Organization
  role: string
  status: AccreditationStatus
}

export interface Event {
  id: string
  opponent: string
  date: string
  status: 'active' | 'past' | 'cancelled'
}
