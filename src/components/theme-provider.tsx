"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      {...props}
      enableSystem={false}
      attribute="class"
      defaultTheme="light"
      disableTransitionOnChange={true}
      forcedTheme="light"
    >
      {children}
    </NextThemesProvider>
  )
}
