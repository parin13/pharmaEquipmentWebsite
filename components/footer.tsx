import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white rounded-lg p-1.5 flex items-center justify-center">
                <Image
                  src="/images/main-logo.png"
                  alt="Nepal Pharma Supply Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-bold">Nepal Pharma</p>
                <p className="text-xs opacity-80">Supply</p>
              </div>
            </div>
            <p className="text-sm opacity-80">
              Nepal&apos;s leading pharmaceutical consultancy and equipment supplier.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="opacity-80 hover:opacity-100 transition-opacity">
                  Services
                </a>
              </li>
              <li>
                <a href="#equipment" className="opacity-80 hover:opacity-100 transition-opacity">
                  Equipment
                </a>
              </li>
              <li>
                <a href="#leadership" className="opacity-80 hover:opacity-100 transition-opacity">
                  Leadership
                </a>
              </li>
              <li>
                <a href="#clients" className="opacity-80 hover:opacity-100 transition-opacity">
                  Clients
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="opacity-80">Facility Design</li>
              <li className="opacity-80">GMP Compliance</li>
              <li className="opacity-80">Project Execution</li>
              <li className="opacity-80">Equipment Supply</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <p className="opacity-80">Sinamangal, Kathmandu</p>
              </li>
              <li>
                <a
                  href="tel:+9749371117"
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                 (974) 937 1117
                </a>
              </li>
              <li>
                <a
                  href="mailto:ishworgodar68@gmail.com"
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  ishworgodar68@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Bottom Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm opacity-80">
            <p>&copy; {currentYear} Nepal Pharma Supply. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <Link href="#" className="hover:opacity-100 transition-opacity">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:opacity-100 transition-opacity">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
