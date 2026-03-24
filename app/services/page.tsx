import type { Metadata } from "next"
import ElectricianSite from "../../components/electrician-site"

export const metadata: Metadata = {
  title: "Services | CircuitDistrict Maintenance",
  description:
    "Maintenance-led electrician services page template for recurring support, managed stock, and operational buyers.",
}

export default function ServicesPage() {
  return <ElectricianSite variant="commercial" currentPage="services" />
}
