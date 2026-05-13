import * as React from "react"
import { cn } from "../../lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "glow"
    size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", ...props }, ref) => {
        return (
            <button
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-bold ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 transition-all duration-300 active:scale-95",
                    {
                        "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/10": variant === "default",
                        "bg-destructive text-destructive-foreground hover:bg-destructive/90": variant === "destructive",
                        "border-2 border-zinc-200 bg-white hover:bg-zinc-50 hover:border-zinc-300 text-foreground": variant === "outline",
                        "bg-zinc-100 text-zinc-900 hover:bg-zinc-200": variant === "secondary",
                        "hover:bg-zinc-100 text-foreground": variant === "ghost",
                        "text-primary underline-offset-4 hover:underline": variant === "link",
                        "bg-primary text-white shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 button-glow": variant === "glow",
                        "h-12 px-6 py-2": size === "default",
                        "h-9 rounded-xl px-4": size === "sm",
                        "h-14 rounded-[1.25rem] px-10 text-base": size === "lg",
                        "h-12 w-12": size === "icon",
                    },
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
