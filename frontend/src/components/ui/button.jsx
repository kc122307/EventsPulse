import * as React from "react"
import { motion } from "framer-motion"

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
  // Base elite styles
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-xs font-black uppercase tracking-widest transition-all focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 active:scale-95 cursor-pointer"
  
  const variants = {
    default: "bg-primary text-white shadow-[0_10px_30px_rgba(255,45,139,0.3)] hover:shadow-[0_15px_40px_rgba(255,45,139,0.5)] hover:bg-primary/90",
    secondary: "bg-secondary text-white shadow-[0_10px_30px_rgba(0,212,255,0.3)] hover:shadow-[0_15px_40px_rgba(0,212,255,0.5)] hover:bg-secondary/90",
    outline: "border border-white/10 bg-transparent hover:bg-white/5 hover:border-white/20",
    ghost: "hover:bg-white/5 text-white/40 hover:text-white",
    elite: "btn-elite" // This uses the global elite class defined in index.css
  }

  const sizes = {
    default: "h-14 px-10",
    sm: "h-10 px-6",
    lg: "h-20 px-16 text-sm",
    icon: "h-12 w-12",
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant || 'default']} ${sizes[size || 'default']} ${className}`}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button }
