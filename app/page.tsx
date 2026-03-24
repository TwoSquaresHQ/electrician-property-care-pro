import type { Metadata } from "next"
import ElectricianSite from "../components/electrician-site"

export const metadata: Metadata = {
  title: "CircuitDistrict Maintenance | Property Electrical Support",
  description:
    "Property-led electrician homepage template for landlords, blocks, and recurring maintenance work.",
}

export default function HomePage() {
  return <ElectricianSite variant="commercial" currentPage="home" />
}
