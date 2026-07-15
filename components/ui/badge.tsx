import * as React from "react"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline'
}

function Badge({ className = '', variant = 'default', ...props }: BadgeProps) {
  let classes = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 "
  
  if (variant === 'default') classes += "border-transparent bg-[#25D366] text-gray-950 hover:bg-[#20bd5a] "
  if (variant === 'secondary') classes += "border-transparent bg-gray-800 text-gray-100 hover:bg-gray-700 "
  if (variant === 'destructive') classes += "border-transparent bg-red-500 text-gray-50 hover:bg-red-600 "
  if (variant === 'outline') classes += "border-gray-800 text-gray-100 "

  return (
    <div className={classes + className} {...props} />
  )
}

export { Badge }
