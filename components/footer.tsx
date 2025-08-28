"use client"

import { Phone, Mail, MapPin } from "lucide-react"
import Image from "next/image"

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <Image
                  src="/at-logo.png"
                  alt="AT Hauling & Junk Removal"
                  width={50}
                  height={50}
                  className="rounded-lg"
                />
                <div>
                  <h3 className="text-xl font-bold">AT Hauling & Junk Removal</h3>
                  <p className="text-primary-foreground/80">Serving North Idaho</p>
                </div>
              </div>
              <p className="text-primary-foreground/80 mb-6 max-w-md">
                Your trusted local partner for professional junk removal, hauling services, and property cleanouts.
                Licensed, insured, and committed to eco-friendly disposal practices.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-accent" />
                  <a href="tel:+12083047792" className="hover:text-accent transition-colors">
                    (208) 304-7792
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-accent" />
                  <a href="mailto:athaulingservices@gmail.com" className="hover:text-accent transition-colors">
                    athaulingservices@gmail.com
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-accent" />
                  <span>Sandpoint, ID & Surrounding Areas</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    Our Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("testimonials")}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    Testimonials
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("gallery")}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    Before & After
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Our Services</h4>
              <ul className="space-y-3 text-primary-foreground/80">
                <li>Junk Removal</li>
                <li>Furniture Haul-away</li>
                <li>Appliance Disposal</li>
                <li>Garage Cleanouts</li>
                <li>Property Cleanup</li>
                <li>Small-Scale Moving</li>
                <li>Custom Hauling Jobs</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-primary-foreground/20 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-primary-foreground/80 text-sm">
                © 2024 AT Hauling & Junk Removal. All rights reserved.
              </div>
              <div className="flex space-x-6 text-sm text-primary-foreground/80">
                <span>Licensed & Insured</span>
                <span>•</span>
                <span>Eco-Friendly Disposal</span>
                <span>•</span>
                <span>Same Day Service Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
