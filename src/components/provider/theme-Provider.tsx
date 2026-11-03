'use client'
import type { ThemeProviderProps } from "next-themes"
import {
  ThemeProvider as NextThemesProvider,
} from "next-themes";

export function ThemeProvider(
    {
        children,
        ...props
    } : ThemeProviderProps
){
    const scriptprops = typeof window ==='undefined'
    ? undefined : ({type : "application/json"} as const)

    return(
        <NextThemesProvider 
        scriptProps={scriptprops}
        {...props}
        >
            {children}
        </NextThemesProvider>
    )
}