import type { Metadata } from "next"
import { getSiteUrl } from "../lib/site-url"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "CircuitDistrict Maintenance | Electrical Services",
  description:
    "A maintenance-led electrician website template built for landlords, managed properties, and repeat service support.",
  keywords: ["property maintenance electrician", "landlord electrician website", "managed property electrical", "maintenance electrician template", "electrician for lettings"],
  openGraph: {
    title: "CircuitDistrict Maintenance | Electrical Services",
    description:
      "A maintenance-led electrician website template built for landlords, managed properties, and repeat service support.",
    type: "website",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
