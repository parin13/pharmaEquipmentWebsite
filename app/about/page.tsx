import {
  Building2,
  ShieldCheck,
  Globe,
  Users,
  Target,
  Award,
  ArrowLeft,
  FlaskConical,
  Microscope,
  Factory,
  BadgeCheck,
  Handshake,
  TrendingUp,
} from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'

const standards = [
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

const services = [
  {
    icon: FlaskConical,
    title: 'Facility Design',
    description: 'Comprehensive pharmaceutical facility design and layout optimization',
  },
  {
    icon: BadgeCheck,
    title: 'GMP Compliance',
    description: 'Expert guidance on achieving and maintaining compliance standards',
  },
  {
    icon: Microscope,
    title: 'Quality Management',
    description: 'Robust quality management systems and regulatory documentation',
  },
  {
    icon: Factory,
    title: 'Project Execution',
    description: 'End-to-end project management aligned with international standards',
  },
  {
    icon: Handshake,
    title: 'Audit Readiness',
    description: 'Preparing facilities for regulatory audits and inspections',
  },
  {
    icon: TrendingUp,
    title: 'Operational Excellence',
    description: 'Sustainable and efficient operations for long-term success',
  },
]

const clients = [
  'Nepal Pharmaceutical Lab',
  'Deurali Janta',
  'National Healthcare',
  'Magnus Pharma',
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Banner */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900"></div>
        {/* Decorative shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/5 rounded-full blur-3xl"></div>
        </div>
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors mb-8 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance leading-tight">
            About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Godar Brother</span> Consultant
          </h1>
          <p className="text-lg sm:text-xl text-blue-100/80 max-w-3xl mx-auto text-balance leading-relaxed">
            Nepal&apos;s trusted quality consultancy for pharmaceutical, healthcare &amp; life-science industries
          </p>

          {/* Standards badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            {standards.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.label}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5"
                >
                  <Icon className="w-4 h-4 text-blue-300" />
                  <span className="text-sm font-semibold text-white">{s.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-white to-blue-50/30 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text content */}
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-secondary leading-tight">
                Delivering Comprehensive Solutions for the Pharmaceutical Industry
              </h2>
              <div className="space-y-5 text-foreground leading-relaxed">
                <p>
                  <strong className="text-secondary">Godar Brother Consultant</strong> is a Nepal-based
                  quality consultancy firm recognized for delivering comprehensive, end-to-end solutions
                  for pharmaceutical, healthcare, and life-science industries. With a strong reputation for
                  developing modern, compliant facilities, the firm integrates the latest technological
                  advancements with practical engineering and regulatory expertise to ensure sustainable and
                  efficient operations.
                </p>
                <p>
                  The company specializes in facility design, GMP compliance, quality management systems,
                  regulatory documentation, and project execution aligned with major international standards,
                  including US FDA, WHO-GMP, and ISO 9000.
                </p>
              </div>
            </div>

            {/* Stats card */}
            <div className="relative">
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-3xl p-10 shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: '10+', label: 'Years Experience' },
                    { value: '50+', label: 'Projects Delivered' },
                    { value: '100%', label: 'Client Satisfaction' },
                    { value: '5+', label: 'Major Clients' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-4">
                      <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                        {stat.value}
                      </p>
                      <p className="text-sm text-blue-200/70 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -inset-4 bg-blue-500/10 rounded-3xl blur-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Lifecycle */}
      <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4 text-balance">
              Full Project Lifecycle Support
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              We support clients through every stage — from concept to compliance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className="bg-white rounded-2xl border border-border p-8 hover:shadow-xl hover:border-primary/40 transition-all duration-300 group relative overflow-hidden"
                >
                  <span className="absolute top-4 right-4 text-6xl font-bold text-muted-foreground/5 group-hover:text-primary/10 transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-blue-50/30 to-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4 text-balance">
              Why Choose Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              What sets Godar Brother Consultant apart
            </p>
          </div>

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

      {/* Trusted Clients */}
      <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4 text-balance">
              Trusted By Industry Leaders
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
              With deep knowledge of local regulatory requirements and global best practices
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {clients.map((client) => (
              <div
                key={client}
                className="bg-gradient-to-br from-slate-50 to-blue-50/50 border border-border rounded-2xl px-8 py-5 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                <span className="font-semibold text-secondary">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900"></div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-balance">
            Our Commitment
          </h2>
          <p className="text-lg sm:text-xl text-blue-100/80 leading-relaxed mb-8 text-balance">
            Driven by a team of experienced professionals and industry experts, Godar Brother
            Consultant continues to play a key role in strengthening Nepal&apos;s pharmaceutical
            infrastructure by enabling organizations to meet international quality standards,
            improve operational efficiency, and compete confidently in global markets.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold px-8 py-3.5 rounded-full hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get In Touch
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
