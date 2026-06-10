'use client'

import { Badge } from './badge'
import type { AccreditationRequest } from '@/lib/types'

interface AccreditationRowProps {
  accreditation: AccreditationRequest
}

export function AccreditationRow({ accreditation }: AccreditationRowProps) {
  const { id, person, organization, role, status } = accreditation
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b last:border-0">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
          {person.firstName[0]}{person.lastName[0]}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">
            {person.firstName} {person.lastName}
          </p>
          <p className="text-xs text-gray-500">{organization.name} · {role}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Badge status={status} />
      </div>
    </div>
  )
}
