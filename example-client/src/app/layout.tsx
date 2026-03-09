"use client"

import {createTheme, ThemeProvider} from "@mui/material"
import {AppRouterCacheProvider} from "@mui/material-nextjs/v15-appRouter"
import "./globals.css"

const theme = createTheme({
  palette: {
    primary: {
      main: "#FF787F",
    },
  },
})

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap" />
      </head>
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <div style={{maxWidth: 1280, margin: "0 auto", padding: "2rem", textAlign: "center"}}>{children}</div>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  )
}
