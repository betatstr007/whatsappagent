import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive'
  size?: 'default' | 'sm' | 'lg'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', ...props }, ref) => {
    let classes = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-gray-950 "
    
    if (variant === 'default') classes += "bg-[#25D366] text-gray-950 hover:bg-[#20bd5a] "
    if (variant === 'outline') classes += "border border-gray-800 bg-transparent hover:bg-gray-800 text-gray-100 "
    if (variant === 'ghost') classes += "hover:bg-gray-800 hover:text-gray-100 "
    if (variant === 'destructive') classes += "bg-red-500 text-gray-50 hover:bg-red-600 "

    if (size === 'default') classes += "h-10 py-2 px-4 "
    if (size === 'sm') classes += "h-9 px-3 rounded-md "
    if (size === 'lg') classes += "h-11 px-8 rounded-md "

    return (
      <button
        className={classes + className}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
