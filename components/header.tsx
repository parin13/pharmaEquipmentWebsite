import { Button } from './ui/button'
import Image from 'next/image'

export default function Header() {
  const navLinks = [
    { label: 'Services', href: '/#services' },
    { label: 'Equipment', href: '/#equipment' },
    { label: 'About', href: '/about' },
    { label: 'Clients', href: '/#clients' },
    { label: 'Contact', href: '/#contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <Image
                src="/images/main-logo.png"
                alt="Nepal Pharma Supply Logo"
                width={40}
                height={40}
                priority
                className="object-contain"
              />
              <div>
                <p className="text-sm font-bold text-secondary leading-tight">Nepal Pharma</p>
                <p className="text-[11px] text-muted-foreground leading-tight">Supply</p>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-foreground font-medium text-sm hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <a href="/#contact" className="hidden md:block">
            <Button className="bg-primary hover:bg-primary/90">Get In Touch</Button>
          </a>
        </div>
      </div>
    </header>
  )
}
