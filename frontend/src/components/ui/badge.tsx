import type { AccreditationStatus } from '@/lib/types'

interface BadgeProps {
  status: AccreditationStatus
}

const config: Record<AccreditationStatus, { label: string; className: string }> = {
  pending:  { label: 'En attente', className: 'bg-amber-100 text-amber-800' },
  approved: { label: 'Approuvée',  className: 'bg-green-100 text-green-800' },
  rejected: { label: 'Refusée',    className: 'bg-red-100 text-red-800'   },
}

export function Badge({ status }: BadgeProps) {
  const { label, className } = config[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {label}
    </span>
  )
}
