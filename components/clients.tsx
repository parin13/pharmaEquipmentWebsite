import Image from 'next/image'

const clients = [
  {
    name: 'Magnus Pharma',
    logo: '/images/magnus-mainlogo.svg',
    type: 'pharmaceutical',
  },
  {
    name: 'Quest Pharmaceuticals',
    logo: '/images/quest.png',
    type: 'pharmaceutical',
  },
  {
    name: 'National Healthcare',
    logo: '/images/natioanl-hc.png',
    type: 'healthcare',
  },
  {
    name: 'Nepal Pharmaceutical Lab',
    logo: '/images/npl-logo-main.svg',
    type: 'pharmaceutical',
  },
  {
    name: 'Deurali Janta',
    logo: '/images/deuralijanta.jpg',
    type: 'pharmaceutical',
  },
  {
    name: 'Everest Parenterals',
    logo: '/images/everest.png',
    type: 'pharmaceutical',
  },
]

export default function Clients() {
  return (
    <section id="clients" className="py-20 sm:py-28 bg-gradient-to-b from-background via-background to-blue-50/20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-slide-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4 text-balance">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Partnering with Nepal's premier pharmaceutical and healthcare companies
          </p>
        </div>

        {/* Clients Grid - 3 Columns, 2 Rows */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mb-24">
          {clients.map((client, index) => (
            <div
              key={client.name}
              className="group flex flex-col items-center text-center transition-all duration-300 hover:transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Logo Card */}
              <div className="w-full h-48 bg-white rounded-2xl border-2 border-border hover:border-primary/60 shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center p-6 mb-6">
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={client.logo || "/placeholder.svg"}
                    alt={client.name}
                    width={200}
                    height={160}
                    className="object-contain max-w-full max-h-full group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>

              {/* Client Name */}
              <h3 className="text-lg font-bold text-secondary group-hover:text-primary transition-colors duration-300 text-balance">
                {client.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-2 capitalize">
                {client.type}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="pt-16 border-t border-border/30 grid grid-cols-3 gap-8">
          <div className="text-center">
            <p className="text-3xl sm:text-4xl font-bold text-primary mb-2">100+</p>
            <p className="text-muted-foreground">Active Clients</p>
          </div>
          <div className="text-center">
            <p className="text-3xl sm:text-4xl font-bold text-primary mb-2">20+</p>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
          <div className="text-center">
            <p className="text-3xl sm:text-4xl font-bold text-primary mb-2">50+</p>
            <p className="text-muted-foreground">Projects Done</p>
          </div>
        </div>
      </div>
    </section>
  )
}
