import type { Metadata } from "next"
import ElectricianSite from "../../components/electrician-site"

export const metadata: Metadata = {
  title: "Discuss Electrical Maintenance | CircuitDistrict Maintenance",
  description:
    "Maintenance electrical enquiry page template for landlords, property managers, and repeat support enquiries.",
}

export default function QuotePage() {
  return <ElectricianSite variant="commercial" currentPage="quote" />
}
