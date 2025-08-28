"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Home, Building, Truck, Wrench, Recycle } from "lucide-react"

export function Services() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const services = [
    {
      icon: Trash2,
      title: "Junk Removal",
      description:
        "Complete junk removal from homes, offices, and properties. We handle everything from old furniture to appliances.",
      features: ["Furniture removal", "Appliance disposal", "Electronics recycling", "General household junk"],
    },
    {
      icon: Home,
      title: "Residential Cleanouts",
      description:
        "Garage, basement, attic, and whole house cleanouts. Perfect for moving, downsizing, or spring cleaning.",
      features: ["Garage cleanouts", "Basement clearing", "Attic cleanouts", "Estate cleanouts"],
    },
    {
      icon: Building,
      title: "Commercial Services",
      description: "Office cleanouts, retail space clearing, and construction debris removal for businesses.",
      features: ["Office cleanouts", "Retail space clearing", "Construction debris", "Property management"],
    },
    {
      icon: Truck,
      title: "Small-Scale Moving",
      description: "Local moving and hauling services for furniture, appliances, and other large items.",
      features: ["Furniture moving", "Appliance transport", "Local hauling", "Delivery services"],
    },
    {
      icon: Wrench,
      title: "Property Cleanup",
      description: "Yard waste removal, property cleanups, and preparation for renovations or sales.",
      features: ["Yard waste removal", "Property cleanups", "Renovation prep", "Landscaping debris"],
    },
    {
      icon: Recycle,
      title: "Custom Jobs",
      description: "Specialized hauling and removal services tailored to your specific needs and requirements.",
      features: ["Custom hauling", "Specialized removal", "Unique projects", "Consultation available"],
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Our Hauling & Removal Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
              From single-item pickups to complete property cleanouts, we handle jobs of all sizes throughout North
              Idaho with professional care and competitive pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-card shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="text-center">
                  <service.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <CardTitle className="text-xl font-bold text-foreground">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button onClick={scrollToContact} className="w-full bg-accent hover:bg-accent/90" variant="default">
                    Get Quote
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="bg-card rounded-lg p-8 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">Need Something Different?</h3>
              <p className="text-muted-foreground mb-6 text-balance">
                We specialize in custom jobs and unique hauling challenges. If you don't see your specific need listed
                above, give us a call - we're always ready to find a solution that works for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={scrollToContact} size="lg" className="bg-accent hover:bg-accent/90">
                  Request Custom Quote
                </Button>
                <Button onClick={() => (window.location.href = "tel:+12083047792")} variant="outline" size="lg">
                  Call (208) 304-7792
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
