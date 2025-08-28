"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle, Truck, Users, Clock } from "lucide-react"

export function About() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Your Trusted North Idaho Hauling Partner
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
              AT Hauling & Junk Removal has been serving the North Idaho community with reliable, professional hauling
              services. We pride ourselves on being the local solution for all your junk removal and hauling needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Why Choose AT Hauling?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Local & Reliable</h4>
                    <p className="text-muted-foreground">
                      Born and raised in North Idaho, we understand our community's needs
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Affordable Pricing</h4>
                    <p className="text-muted-foreground">
                      Competitive rates with no hidden fees - what we quote is what you pay
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Eco-Conscious</h4>
                    <p className="text-muted-foreground">
                      We recycle and donate whenever possible to minimize landfill waste
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Fully Insured</h4>
                    <p className="text-muted-foreground">Licensed, bonded, and insured for your peace of mind</p>
                  </div>
                </div>
              </div>

              <Button onClick={scrollToContact} className="mt-8 bg-accent hover:bg-accent/90" size="lg">
                Get Your Free Estimate
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card rounded-lg p-6 text-center shadow-lg">
                <Truck className="w-12 h-12 text-accent mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-foreground mb-2">500+</h4>
                <p className="text-muted-foreground">Jobs Completed</p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center shadow-lg">
                <Users className="w-12 h-12 text-accent mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-foreground mb-2">100%</h4>
                <p className="text-muted-foreground">Customer Satisfaction</p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center shadow-lg">
                <Clock className="w-12 h-12 text-accent mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-foreground mb-2">Same Day</h4>
                <p className="text-muted-foreground">Service Available</p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center shadow-lg">
                <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-foreground mb-2">5 Years</h4>
                <p className="text-muted-foreground">Serving North Idaho</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
