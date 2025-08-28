"use client"

import { Button } from "@/components/ui/button"
import { Phone, ArrowDown } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleCall = () => {
    window.location.href = "tel:+12083047792"
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-muted to-background">
      <div className="absolute inset-0 bg-[url('/north-idaho-mountain-landscape-with-pine-trees.png')] bg-cover bg-center opacity-10"></div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <Image
              src="/at-logo.png"
              alt="AT Hauling & Junk Removal"
              width={200}
              height={200}
              className="mx-auto mb-4 sm:mb-6 rounded-2xl shadow-lg w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-52 lg:h-52"
            />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance leading-tight">
            Professional Hauling & Junk Removal
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 text-balance max-w-3xl mx-auto">
            Serving North Idaho with reliable, affordable, and eco-friendly waste removal services
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 max-w-md sm:max-w-none mx-auto">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 w-full sm:w-auto"
            >
              Get Free Quote
            </Button>
            <Button
              onClick={handleCall}
              variant="outline"
              size="lg"
              className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 bg-transparent w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              (208) 304-7792
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 text-center">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 sm:p-6 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-accent mb-2">Same Day</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Quick response for urgent cleanups</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 sm:p-6 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-accent mb-2">Licensed</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Fully insured and bonded</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 sm:p-6 shadow-lg sm:col-span-2 md:col-span-1">
              <h3 className="text-xl sm:text-2xl font-bold text-accent mb-2">Eco-Friendly</h3>
              <p className="text-sm sm:text-base text-muted-foreground">Responsible disposal and recycling</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
