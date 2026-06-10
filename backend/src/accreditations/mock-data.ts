import type { AccreditationRequest } from './dto/accreditation.dto'

export const MOCK_EVENT = {
  id: 'event-1',
  opponent: 'Olympique Lyonnais',
  date: '2025-03-15T20:45:00.000Z',
  status: 'active' as const,
}

export const MOCK_ACCREDITATIONS: AccreditationRequest[] = [
  {
    id: 'acc-1',
    eventId: 'event-1',
    person: { id: 'p-1', firstName: 'Sophie', lastName: 'Martin', photoUrl: null },
    organization: { id: 'org-1', name: 'Canal+' },
    role: 'Journaliste',
    status: 'pending',
  },
  {
    id: 'acc-2',
    eventId: 'event-1',
    person: { id: 'p-2', firstName: 'Thomas', lastName: 'Bernard', photoUrl: null },
    organization: { id: 'org-1', name: 'Canal+' },
    role: 'Caméraman',
    status: 'approved',
  },
  {
    id: 'acc-3',
    eventId: 'event-1',
    person: { id: 'p-3', firstName: 'Lucie', lastName: 'Dubois', photoUrl: null },
    organization: { id: 'org-2', name: 'Sodexo' },
    role: 'Responsable restauration',
    status: 'pending',
  },
  {
    id: 'acc-4',
    eventId: 'event-1',
    person: { id: 'p-4', firstName: 'Marc', lastName: 'Petit', photoUrl: null },
    organization: { id: 'org-2', name: 'Sodexo' },
    role: 'Agent de service',
    status: 'rejected',
  },
  {
    id: 'acc-5',
    eventId: 'event-1',
    person: { id: 'p-5', firstName: 'Emma', lastName: 'Leroy', photoUrl: null },
    organization: { id: 'org-1', name: 'Canal+' },
    role: 'Présentatrice',
    status: 'pending',
  },
]
