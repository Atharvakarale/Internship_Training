import { Providers } from "./providers"
import "./globals.css"

export const metadata = {
  title: "Todo ML Recommender",
  description: "Smart task management with AI-powered recommendations",
    generator: 'v0.app'
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3b82f6",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
