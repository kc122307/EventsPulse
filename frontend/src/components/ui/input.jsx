import * as React from "react"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={`flex h-12 w-full rounded-2xl border border-white/5 bg-white/[0.03] px-6 py-3 text-sm font-medium transition-all placeholder:text-white/20 focus:outline-hidden focus:border-primary/50 focus:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }
