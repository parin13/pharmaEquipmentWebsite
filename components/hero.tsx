import { Button } from './ui/button'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-blue-50/30"></div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl animate-float opacity-70"></div>
        <div className="absolute -bottom-40 left-10 w-96 h-96 bg-secondary/10 rounded-full mix-blend-multiply filter blur-3xl animate-float opacity-70" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl animate-float opacity-50" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-in">
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-secondary mb-4 leading-tight text-balance">
                End-to-End
                <br />
                <span className="bg-gradient-to-r from-primary to-secondary/80 bg-clip-text text-transparent">
                  Pharmaceutical Excellence
                </span>
              </h1>
            </div>

            <div className="space-y-4">
              <p className="text-xl sm:text-2xl font-semibold text-secondary">
                Nepal Based Quality Consultancy Firm
              </p>

              <p className="text-base sm:text-lg text-foreground/80 max-w-xl leading-relaxed">
                Leading pharmaceutical facility design, GMP compliance, and equipment supply solutions. We deliver world-class standards to Nepal's pharmaceutical industry.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#services" className="group">
                <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg h-auto w-full sm:w-auto shadow-lg hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105">
                  Explore Services
                </Button>
              </a>
              <a href="#contact" className="group">
                <Button className="bg-secondary hover:bg-secondary/90 text-white px-8 py-6 text-lg h-auto w-full sm:w-auto shadow-lg hover:shadow-xl hover:shadow-secondary/30 transition-all duration-300 transform hover:scale-105">
                  Get In Touch
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-bold text-primary">20+</p>
                <p className="text-sm text-foreground/60">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">100+</p>
                <p className="text-sm text-foreground/60">Clients Served</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-foreground/60">Projects Completed</p>
              </div>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative h-96 lg:h-full min-h-96 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-secondary/20 rounded-2xl blur-2xl"></div>
            
            <div className="relative h-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero-pharma.jpg"
                alt="Pharmaceutical professional in modern manufacturing facility"
                fill
                className="object-cover"
                priority
              />
              
              {/* Overlay accent */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              
              {/* Floating card accent */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur rounded-lg p-4 shadow-lg animate-float">
                <p className="text-sm font-semibold text-secondary">ISO Certified</p>
                <p className="text-xs text-foreground/70">WHO-GMP & FDA Compliant Solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce text-secondary/60">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
