import {
  Building2,
  ShieldCheck,
  Globe,
  Users,
  Target,
  Award,
} from 'lucide-react'

const highlights = [
  { label: 'US FDA', icon: ShieldCheck },
  { label: 'WHO-GMP', icon: Globe },
  { label: 'ISO 9000', icon: Award },
]

const pillars = [
  {
    icon: Building2,
    title: 'End-to-End Solutions',
    description:
      'From conceptual planning and layout design to validation, audit readiness, and regulatory approval — we cover the entire project lifecycle.',
  },
  {
    icon: ShieldCheck,
    title: 'GMP & Regulatory Expertise',
    description:
      'Deep knowledge of US FDA, WHO-GMP, and ISO 9000 standards ensures your facilities are built for compliance and long-term operational excellence.',
  },
  {
    icon: Users,
    title: 'Trusted Partnerships',
    description:
      'Proven collaborations with leading Nepali pharmaceutical manufacturers including Nepal Pharmaceutical Lab, Deurali Janta, National Healthcare, and Magnus Pharma.',
  },
  {
    icon: Target,
    title: 'Strengthening Nepal\'s Pharma Sector',
    description:
      'Enabling organizations to meet international quality standards, improve efficiency, and compete confidently in global markets.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-gradient-to-b from-blue-50/30 to-background relative overflow-hidden"
    >
      {/* Decorative background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4 text-balance">
            About Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Nepal&apos;s trusted quality consultancy for pharmaceutical, healthcare &amp; life-science industries
          </p>
        </div>

        {/* Main copy */}
        <div className="max-w-3xl mx-auto mb-16 space-y-6 text-foreground leading-relaxed text-center">
          <p>
            <strong className="text-secondary">Godar Brother Consultant</strong> is a Nepal-based
            quality consultancy firm recognized for delivering comprehensive, end-to-end solutions
            for pharmaceutical, healthcare, and life-science industries. With a strong reputation for
            developing modern, compliant facilities, the firm integrates the latest technological
            advancements with practical engineering and regulatory expertise to ensure sustainable and
            efficient operations.
          </p>
          <p>
            Driven by a team of experienced professionals and industry experts, Godar Brother
            Consultant continues to play a key role in strengthening Nepal&apos;s pharmaceutical
            infrastructure by enabling organizations to meet international quality standards, improve
            operational efficiency, and compete confidently in global markets.
          </p>
        </div>

        {/* Standards highlight strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-16">
          {highlights.map((h) => {
            const Icon = h.icon
            return (
              <div
                key={h.label}
                className="flex items-center gap-2 bg-white border border-border rounded-full px-5 py-2.5 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300"
              >
                <Icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-secondary">{h.label}</span>
              </div>
            )
          })}
        </div>

        {/* Pillar cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl border border-border p-8 hover:shadow-xl hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}