import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import Image from 'next/image'

const equipment = [
  {
    id: 1,
    name: 'Filling Lines',
    description: 'Advanced automatic filling systems for vials, ampoules, and cartridges with precision dosing technology',
    image: '/images/equipment-filling-lines.jpg',
  },
  {
    id: 2,
    name: 'Blow Fill Seal (BFS)',
    description: 'Modern BFS technology for aseptic filling of liquid and semi-solid pharmaceuticals in single operation',
    image: '/images/equipment-bfs.jpg',
  },
  {
    id: 3,
    name: 'Solution Preparation Tanks',
    description: 'Sterile solution preparation and storage equipment with advanced mixing systems and temperature control',
    image: '/images/equipment-tanks.jpg',
  },
  {
    id: 4,
    name: 'Visual Inspection Machines',
    description: 'High-speed automated visual inspection for quality control and defect detection using advanced imaging',
    image: '/images/equipment-inspection.jpg',
  },
  {
    id: 5,
    name: 'Containment Isolation Technology',
    description: 'Customized containment systems for enhanced operator safety and environmental protection',
    image: '/images/equipment-containment.jpg',
  },
  {
    id: 6,
    name: 'Custom Equipment Solutions',
    description: 'Tailored pharmaceutical machinery designed for specialized manufacturing and compliance requirements',
    image: '/images/equipment-custom.jpg',
  },
]

export default function Equipment() {
  return (
    <section id="equipment" className="py-20 sm:py-28 bg-gradient-to-b from-white via-white to-blue-50/20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/8 rounded-full blur-3xl"></div>
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-secondary/8 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-slide-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4 text-balance">
            Equipment Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            State-of-the-art pharmaceutical equipment and machinery designed for maximum efficiency, compliance, and precision manufacturing
          </p>
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipment.map((item, index) => (
            <Card 
              key={item.id} 
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 group cursor-pointer border border-border/50 hover:border-primary/60"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative h-64 w-full bg-gradient-to-b from-primary/10 to-secondary/10 overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Premium Badge */}
                <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                  Premium
                </div>

                {/* Equipment icon overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur rounded-full p-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content */}
              <CardHeader className="pb-3">
                <CardTitle className="text-secondary text-xl group-hover:text-primary transition-colors duration-300">
                  {item.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-foreground/75 group-hover:text-foreground transition-colors duration-300 leading-relaxed">
                  {item.description}
                </CardDescription>
                
                {/* Specifications */}
                <div className="pt-3 border-t border-border/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">GMP Compliant</span>
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                  </div>
                </div>

                {/* Learn More Link */}
                <div className="pt-2">
                  <a href="#contact" className="text-primary font-semibold text-sm hover:text-primary/80 transition-colors inline-flex items-center gap-2 group/link">
                    View specifications
                    <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="mt-20 pt-16 border-t border-border/30 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-bold text-secondary mb-2">Fully Certified</h4>
            <p className="text-sm text-muted-foreground">ISO 9000, WHO-GMP, and FDA compliant equipment</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="font-bold text-secondary mb-2">High Performance</h4>
            <p className="text-sm text-muted-foreground">State-of-the-art technology for maximum efficiency</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5-4a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h4 className="font-bold text-secondary mb-2">Expert Support</h4>
            <p className="text-sm text-muted-foreground">Installation, training, and ongoing technical support</p>
          </div>
        </div>
      </div>
    </section>
  )
}
