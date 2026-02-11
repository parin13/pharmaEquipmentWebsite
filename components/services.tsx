import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { CheckCircle2, Building2, FileCheck } from 'lucide-react'
import Image from 'next/image'

const services = [
  {
    id: 1,
    title: 'Facility Design',
    description:
      'Comprehensive pharmaceutical facility design and layout optimization for maximum efficiency and compliance.',
    icon: Building2,
    image: '/images/service-facility-design.jpg',
    features: [
      'Layout optimization',
      'Workflow design',
      'Cleanroom planning',
      'Utility design',
    ],
  },
  {
    id: 2,
    title: 'GMP Compliance',
    description:
      'Expert guidance on achieving and maintaining FDA, WHO-GMP, and ISO 9000 compliance standards.',
    icon: FileCheck,
    image: '/images/service-gmp-compliance.jpg',
    features: [
      'US FDA guidelines',
      'WHO-GMP standards',
      'ISO 9000 certification',
      'Quality documentation',
    ],
  },
  {
    id: 3,
    title: 'Project Execution',
    description:
      'End-to-end project management and execution for pharmaceutical installations and upgrades.',
    icon: CheckCircle2,
    image: '/images/service-project-execution.jpg',
    features: [
      'Project management',
      'Installation support',
      'Quality assurance',
      'Training & support',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4 text-balance">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive pharmaceutical consultancy and equipment solutions
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card 
                key={service.id} 
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
              >
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-b from-primary/10 to-secondary/10">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content Section */}
                <CardHeader className="pb-3">
                  <CardTitle className="text-secondary group-hover:text-primary transition-colors">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
