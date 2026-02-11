import Image from 'next/image'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 sm:py-28 bg-gradient-to-b from-background to-blue-50/20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4 text-balance">
            Leadership
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Dedicated expertise guiding pharmaceutical excellence
          </p>
        </div>

        {/* Leadership Layout */}
        <div className="flex flex-col items-center gap-12">
          {/* Visiting Card - Full Width, Proper Aspect Ratio */}
          <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-xl border border-border hover:shadow-2xl transition-shadow duration-300">
            <Image
              src="/visiting-card.jpg"
              alt="Ishwor Godar Business Card - Pharmaceutical Equipment Supplier"
              width={1200}
              height={600}
              className="w-full h-auto object-contain"
              priority
            />
          </div>

          {/* Content Below Card */}
          <div className="w-full max-w-2xl">
            {/* Name and Title */}
            <div className="text-center mb-8">
              <h3 className="text-3xl sm:text-4xl font-bold text-secondary mb-2">Ishwor Godar</h3>
              <p className="text-xl font-semibold text-primary">Managing Director</p>
            </div>

            {/* Bio */}
            <p className="text-foreground leading-relaxed text-center mb-10">
              With extensive experience in pharmaceutical consulting and equipment supply,
              Ishwor Godar founded Godar Brother Consultant to bring world-class expertise
              to Nepal&apos;s pharmaceutical industry.
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="bg-white rounded-xl border border-border p-6 text-center hover:shadow-md hover:border-primary/40 transition-all duration-300">
                <h4 className="font-bold text-secondary mb-3 text-sm uppercase tracking-wide">Expertise</h4>
                <p className="text-sm text-foreground leading-relaxed">
                  GMP Compliance, Facility Design, Project Management, Equipment Sourcing
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-6 text-center hover:shadow-md hover:border-primary/40 transition-all duration-300">
                <h4 className="font-bold text-secondary mb-3 text-sm uppercase tracking-wide">Mission</h4>
                <p className="text-sm text-foreground leading-relaxed">
                  Pharmaceutical quality consultancy and equipment solutions for Nepal
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-6 text-center hover:shadow-md hover:border-primary/40 transition-all duration-300">
                <h4 className="font-bold text-secondary mb-3 text-sm uppercase tracking-wide">Vision</h4>
                <p className="text-sm text-foreground leading-relaxed">
                  Elevating pharmaceutical manufacturing standards across Nepal
                </p>
              </div>
            </div>

            {/* Contact Row */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 border-t border-border">
              <a href="tel:+9749371117" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-medium">(+974) 937 1117</span>
              </a>
              <a href="mailto:ishworgodar68@gmail.com" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-medium">ishworgodar68@gmail.com</span>
              </a>
              <div className="flex items-center gap-2 text-foreground">
                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-medium">Kathmandu, Sinamangal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
