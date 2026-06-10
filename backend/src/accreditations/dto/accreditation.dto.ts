export type AccreditationStatus = 'pending' | 'approved' | 'rejected'

export interface AccreditationRequest {
  id: string
  eventId: string
  person: {
    id: string
    firstName: string
    lastName: string
    photoUrl: string | null
  }
  organization: {
    id: string
    name: string
  }
  role: string
  status: AccreditationStatus
}
