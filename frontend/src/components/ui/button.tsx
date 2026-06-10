interface ButtonProps {
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  variant?: 'primary' | 'ghost'
  children: React.ReactNode
}

export function Button({ onClick, disabled, loading, variant = 'primary', children }: ButtonProps) {
  const base = 'inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    ghost:   'bg-transparent text-gray-600 hover:bg-gray-100',
  }
  return (
    <button onClick={onClick} disabled={disabled || loading} className={`${base} ${variants[variant]}`}>
      {loading ? 'Chargement...' : children}
    </button>
  )
}
