import Link from "next/link"
import { AlertTriangle, ArrowRight, BatteryCharging, Bolt, Building2, CheckCircle2, Home, PhoneCall, ShieldCheck, Zap } from "lucide-react"

type ElectricianVariant = "emergency" | "premium" | "commercial"
type ElectricianPage = "home" | "services" | "quote"

const configs = {
  emergency: {
    brand: "RapidVolt Electric",
    strap: "Emergency electrician & same-day fault response",
    phone: "0131 333 0891",
    accentBg: "bg-[#c74b23]",
    accentSoft: "bg-[#c74b23]/10",
    accentText: "text-[#c74b23]",
    ink: "text-[#111111]",
    pageBg: "bg-[#f8f5f2]",
    muted: "text-[#625850]",
    line: "border-black/10",
    cta: "Book emergency electrician",
    heroTitle: "A faster electrician site built for urgent faults, tripping boards, and clear phone paths.",
    heroCopy: "Designed for electricians who win work through responsiveness. The layout is shaped around phone-first urgency, same-day reassurance, and local searches where hesitation loses the enquiry.",
    fitTitle: "Built for urgent electrical demand",
    fitCopy: "This direction is for businesses where availability and speed are part of the offer itself. It keeps the booking path obvious without making the site feel cheap or chaotic.",
    proofTitle: "Why this version feels different",
    proofCopy: "The structure is more decisive, the hierarchy is tighter, and the service framing is built around urgent fault-finding behaviour rather than brochure browsing.",
    services: ["Power loss and fault finding", "Tripping circuits and consumer units", "Burning smells and urgent safety issues", "Same-day domestic callouts"],
  },
  premium: {
    brand: "Oakwell Electric Studio",
    strap: "Lighting, upgrades, and high-trust residential electrical work",
    phone: "0131 333 0892",
    accentBg: "bg-[#8b6a4e]",
    accentSoft: "bg-[#8b6a4e]/10",
    accentText: "text-[#8b6a4e]",
    ink: "text-[#221912]",
    pageBg: "bg-[#f5f0ea]",
    muted: "text-[#6c6259]",
    line: "border-black/10",
    cta: "Request a home electrical quote",
    heroTitle: "A calmer electrician website for lighting upgrades, rewires, and homeowners comparing quality carefully.",
    heroCopy: "This version is built for electricians who do more than emergency callouts. It suits lighting design, sockets, consumer unit upgrades, renovation work, and a more premium residential position.",
    fitTitle: "Built for thoughtful residential buying journeys",
    fitCopy: "This direction gives more space to trust, finish quality, and reassurance. It is better suited to homeowners comparing options rather than people in pure panic mode.",
    proofTitle: "Why this version feels different",
    proofCopy: "The page rhythm is quieter, the service framing is more design-aware, and the conversion path feels less transactional than an urgent trade template.",
    services: ["Feature lighting and room upgrades", "Sockets, switches, and rewires", "Consumer unit improvements", "Planned residential electrical work"],
  },
  commercial: {
    brand: "CircuitDistrict Maintenance",
    strap: "Landlord, managed property, and repeat electrical support",
    phone: "0131 333 0893",
    accentBg: "bg-[#145c76]",
    accentSoft: "bg-[#145c76]/10",
    accentText: "text-[#145c76]",
    ink: "text-[#10222c]",
    pageBg: "bg-[#eff6f8]",
    muted: "text-[#556a73]",
    line: "border-black/10",
    cta: "Discuss electrical maintenance",
    heroTitle: "A stronger electrician template for landlords, blocks, letting agents, and repeat maintenance work.",
    heroCopy: "This variant is aimed at electrical businesses that need to look organised, dependable, and operationally clear for repeat work rather than only one-off domestic enquiries.",
    fitTitle: "Built for repeat-work and operational trust",
    fitCopy: "This version leans into structure, reliability, and account-style support. It suits businesses that want better recurring work instead of only ad hoc jobs.",
    proofTitle: "Why this version feels different",
    proofCopy: "The language is more operational, the service mix is more property-led, and the site feels more suitable for managers, landlords, and commercial buyers.",
    services: ["Landlord certificates and remedials", "Block and communal maintenance", "Reactive repairs across managed stock", "Planned maintenance and reporting"],
  },
} as const

function getHref(basePath: string, page: ElectricianPage) {
  if (page === "home") return basePath || "/"
  return `${basePath}/${page}`
}

function Nav({ basePath, currentPage, accentText }: { basePath: string; currentPage: ElectricianPage; accentText: string }) {
  const items = [
    { label: "Home", href: getHref(basePath, "home"), page: "home" as const },
    { label: "Services", href: getHref(basePath, "services"), page: "services" as const },
    { label: "Quote", href: getHref(basePath, "quote"), page: "quote" as const },
  ]

  return (
    <nav className="hidden items-center gap-8 text-sm md:flex">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className={currentPage === item.page ? `${accentText} font-medium` : "text-black/60 transition hover:text-black"}>
          {item.label}
        </Link>
      ))}
    </nav>
  )
}

function Header({ variant, basePath, currentPage }: { variant: ElectricianVariant; basePath: string; currentPage: ElectricianPage }) {
  const config = configs[variant]
  return (
    <header className={`sticky top-0 z-20 border-b ${config.line} bg-white/92 backdrop-blur`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <div>
          <div className={`text-xs font-semibold uppercase tracking-[0.22em] ${config.accentText}`}>{config.brand}</div>
          <div className={`mt-1 text-sm ${config.muted}`}>{config.strap}</div>
        </div>
        <Nav basePath={basePath} currentPage={currentPage} accentText={config.accentText} />
        <a href={`tel:+44${config.phone.replace(/\s+/g, "").slice(1)}`} className={`inline-flex items-center rounded-full ${config.accentBg} px-4 py-2 text-sm font-semibold text-white`}>
          <PhoneCall className="mr-2 h-4 w-4" />
          {config.phone}
        </a>
      </div>
    </header>
  )
}

function HomePage({ variant, basePath }: { variant: ElectricianVariant; basePath: string }) {
  const config = configs[variant]
  const intro =
    variant === "commercial"
      ? "A maintenance-led electrical template for landlords, block managers, and repeat operational support."
      : variant === "premium"
        ? "A more considered electrician template for upgrades, rewires, and homeowner trust."
        : "A phone-first emergency electrician template for urgent power issues and same-day local action."

  const panelLabel =
    variant === "commercial" ? "Operational view" : variant === "premium" ? "Residential fit" : "Live response panel"

  const icon = variant === "commercial" ? Building2 : variant === "premium" ? Home : AlertTriangle
  const PanelIcon = icon

  return (
    <>
      <section className={`${config.pageBg} py-14`}>
        <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <div className={`inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${config.accentText}`}>
              {intro}
            </div>
            <h1 className={`mt-6 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight ${config.ink} md:text-6xl`}>
              {config.heroTitle}
            </h1>
            <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${config.muted}`}>{config.heroCopy}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={getHref(basePath, "quote")} className={`rounded-full ${config.accentBg} px-5 py-3 text-sm font-semibold text-white`}>
                {config.cta}
              </Link>
              <Link href={getHref(basePath, "services")} className="inline-flex items-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-black">
                Explore Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[2.2rem] border border-black/10 bg-white p-7 shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
              <div className="flex items-center justify-between">
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-[0.16em] ${config.accentText}`}>{panelLabel}</div>
                  <div className={`mt-3 text-3xl font-semibold ${config.ink}`}>{config.fitTitle}</div>
                </div>
                <div className={`rounded-full ${config.accentSoft} p-3`}>
                  <PanelIcon className={`h-5 w-5 ${config.accentText}`} />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {config.services.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-black/10 bg-gray-50 px-4 py-4">
                    <CheckCircle2 className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${config.accentText}`} />
                    <span className="text-sm leading-6 text-black/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.8rem] border border-black/10 bg-white p-5">
                <div className={`text-xs font-semibold uppercase tracking-[0.16em] ${config.accentText}`}>Why it feels different</div>
                <p className={`mt-3 text-sm leading-relaxed ${config.muted}`}>{config.proofCopy}</p>
              </div>
              <div className={`rounded-[1.8rem] border border-black/10 ${variant === "commercial" ? "bg-[#f4fafc]" : variant === "premium" ? "bg-[#faf7f2]" : "bg-[#fff3ef]"} p-5`}>
                <div className={`text-xs font-semibold uppercase tracking-[0.16em] ${config.accentText}`}>Best fit</div>
                <p className={`mt-3 text-sm leading-relaxed ${config.muted}`}>{config.fitCopy}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <p className={`text-sm font-semibold uppercase tracking-[0.18em] ${config.accentText}`}>Why this structure works</p>
            <h2 className={`mt-3 text-4xl font-semibold tracking-tight ${config.ink}`}>
              This is built around electrician-specific buying behaviour, not a generic trade layout with new colours.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                icon: Zap,
                title: "Electrician-first service logic",
                copy: "The page hierarchy separates the electrical jobs customers actually compare rather than forcing them into generic trade buckets.",
              },
              {
                icon: Bolt,
                title: "Stronger buyer fit",
                copy: variant === "commercial"
                  ? "The structure fits landlords, letting agents, and repeat maintenance buyers better than a domestic-only trade site."
                  : variant === "premium"
                    ? "The structure suits homeowners comparing finish quality, trust, and upgrade planning rather than only urgent response speed."
                    : "The structure is designed for phone-first, high-intent local traffic where urgency and clarity decide the enquiry.",
              },
              {
                icon: ShieldCheck,
                title: "Better trust framing",
                copy: "Reviews, service coverage, and the closing CTA path are framed around electrical work rather than copied from another business type.",
              },
              {
                icon: BatteryCharging,
                title: "Expansion-ready SEO base",
                copy: "The layout still supports service pages, local pages, and future content growth without rebuilding the architecture.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.75rem] border border-black/10 bg-gray-50 p-5">
                <item.icon className={`h-5 w-5 ${config.accentText}`} />
                <h3 className={`mt-4 text-xl font-semibold ${config.ink}`}>{item.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${config.muted}`}>{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function ServicesPage({ variant }: { variant: ElectricianVariant }) {
  const config = configs[variant]
  const cards =
    variant === "commercial"
      ? [
          ["Landlord safety checks", "For EICRs, remedials, and recurring support across managed properties."],
          ["Communal maintenance", "For blocks, shared areas, and repeat electrical repairs where reliability matters more than flash."],
          ["Reactive support", "For managed stock, callouts, and faster operational response pathways."],
          ["Planned works", "For lighting upgrades, board changes, inspections, and recurring maintenance windows."],
        ]
      : variant === "premium"
        ? [
            ["Lighting and feature upgrades", "For visible in-home electrical work where finish and planning matter."],
            ["Consumer unit improvements", "For higher-trust upgrade jobs and safer domestic electrical systems."],
            ["Rewires and renovation work", "For planned residential projects where the customer is comparing options carefully."],
            ["Sockets and room upgrades", "For practical homeowner jobs that still need a more polished quote journey."],
          ]
        : [
            ["Power loss and urgent faults", "For emergency jobs where the next step needs to be obvious immediately."],
            ["Tripping circuits", "For time-sensitive household issues that drive fast phone action."],
            ["Burning smells and safety concerns", "For urgent local electrical support with clear homeowner language."],
            ["Same-day callouts", "For local traffic that needs service clarity, reassurance, and a quick path to contact."],
          ]

  return (
    <section className={`${config.pageBg} py-16`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className={`text-sm font-semibold uppercase tracking-[0.18em] ${config.accentText}`}>Services page direction</p>
          <h1 className={`mt-3 text-5xl font-semibold tracking-tight ${config.ink}`}>A services page that matches this electrician position properly.</h1>
          <p className={`mt-5 text-lg leading-relaxed ${config.muted}`}>
            The services structure changes with the business model. That is the point. A stronger template family should help different electrician businesses present themselves more credibly, not just wear different styling.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map(([title, copy]) => (
            <div key={title} className="rounded-[1.75rem] border border-black/10 bg-white p-6">
              <h2 className={`text-2xl font-semibold ${config.ink}`}>{title}</h2>
              <p className={`mt-3 text-sm leading-relaxed ${config.muted}`}>{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function QuotePage({ variant }: { variant: ElectricianVariant }) {
  const config = configs[variant]
  const prompts =
    variant === "commercial"
      ? ["Property type or portfolio size", "Certificates or remedials needed", "Reactive or planned support", "Best contact for coordination"]
      : variant === "premium"
        ? ["Type of electrical work", "Room or project context", "Preferred timescale", "Any finish or fixture detail that matters"]
        : ["What has happened", "How urgent it is", "Your area", "Best contact number right now"]

  return (
    <section className={`${config.pageBg} py-16`}>
      <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className={`text-sm font-semibold uppercase tracking-[0.18em] ${config.accentText}`}>Quote page direction</p>
          <h1 className={`mt-3 text-5xl font-semibold tracking-tight ${config.ink}`}>The enquiry flow changes too, not just the homepage.</h1>
          <p className={`mt-5 text-lg leading-relaxed ${config.muted}`}>
            A premium residential electrician, a same-day emergency electrician, and a maintenance-led electrical business should not ask for the exact same thing in the exact same way.
          </p>
          <div className="mt-8 space-y-3">
            {prompts.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border border-black/10 bg-white px-4 py-4">
                <CheckCircle2 className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${config.accentText}`} />
                <span className="text-sm leading-6 text-black/80">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
          <div className={`text-xs font-semibold uppercase tracking-[0.18em] ${config.accentText}`}>Enquiry panel example</div>
          <h2 className={`mt-3 text-3xl font-semibold ${config.ink}`}>{config.cta}</h2>
          <p className={`mt-3 text-sm leading-relaxed ${config.muted}`}>
            This is still a lightweight template flow, but the messaging, field prompts, and reassurance layer should reflect the kind of electrical work the business actually wants more of.
          </p>
          <div className="mt-8 grid gap-4">
            {["Name", "Phone", "Postcode", "Job details"].map((field) => (
              <div key={field} className="rounded-2xl border border-black/10 bg-gray-50 px-4 py-4 text-sm text-black/55">
                {field}
              </div>
            ))}
          </div>
          <div className="mt-6">
            <div className={`inline-flex items-center rounded-full ${config.accentBg} px-5 py-3 text-sm font-semibold text-white`}>
              Send enquiry
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ variant, basePath }: { variant: ElectricianVariant; basePath: string }) {
  const config = configs[variant]
  return (
    <footer className={`border-t ${config.line} bg-white/70`}>
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className={`text-xs font-semibold uppercase tracking-[0.22em] ${config.accentText}`}>{config.brand}</div>
            <h2 className={`mt-4 max-w-xl text-4xl font-semibold leading-tight ${config.ink}`}>{config.proofTitle}</h2>
            <p className={`mt-4 max-w-lg text-sm leading-relaxed ${config.muted}`}>{config.proofCopy}</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className={`text-xs font-semibold uppercase tracking-[0.16em] ${config.accentText}`}>Pages</div>
              <div className={`mt-4 space-y-3 text-sm ${config.muted}`}>
                <Link href={getHref(basePath, "home")} className="block">Home</Link>
                <Link href={getHref(basePath, "services")} className="block">Services</Link>
                <Link href={getHref(basePath, "quote")} className="block">Quote</Link>
              </div>
            </div>
            <div>
              <div className={`text-xs font-semibold uppercase tracking-[0.16em] ${config.accentText}`}>Fit</div>
              <div className={`mt-4 space-y-3 text-sm ${config.muted}`}>
                {config.services.slice(0, 3).map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            </div>
            <div>
              <div className={`text-xs font-semibold uppercase tracking-[0.16em] ${config.accentText}`}>Contact</div>
              <div className={`mt-4 space-y-3 text-sm ${config.muted}`}>
                <a href={`tel:+44${config.phone.replace(/\s+/g, "").slice(1)}`} className="block">{config.phone}</a>
                <a href="mailto:hello@electricpreview.co" className="block">hello@electricpreview.co</a>
                <Link href={getHref(basePath, "quote")} className={`block font-medium ${config.ink}`}>{config.cta}</Link>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-10 border-t ${config.line} pt-6 text-sm ${config.muted}`}>
          <a href="https://twosquares.co.uk" target="_blank" rel="noopener noreferrer">
            Website Developed by TwoSquares
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function ElectricianBrandedTemplateSite({
  variant,
  currentPage,
  basePath = "",
}: {
  variant: ElectricianVariant
  currentPage: ElectricianPage
  basePath?: string
}) {
  const config = configs[variant]
  return (
    <div className={`min-h-screen ${config.pageBg} ${config.ink}`}>
      <Header variant={variant} basePath={basePath} currentPage={currentPage} />
      {currentPage === "home" ? <HomePage variant={variant} basePath={basePath} /> : null}
      {currentPage === "services" ? <ServicesPage variant={variant} /> : null}
      {currentPage === "quote" ? <QuotePage variant={variant} /> : null}
      <Footer variant={variant} basePath={basePath} />
    </div>
  )
}
