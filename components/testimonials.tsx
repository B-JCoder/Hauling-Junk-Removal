"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Sandpoint, ID",
      rating: 5,
      text: "AT Hauling helped us clear out our garage before moving. They were professional, punctual, and very reasonably priced. Highly recommend!",
    },
    {
      name: "Mike Thompson",
      location: "Coeur d'Alene, ID",
      rating: 5,
      text: "Needed same-day junk removal for a rental property. They came out within hours and did an amazing job. Will definitely use them again.",
    },
    {
      name: "Lisa Martinez",
      location: "Post Falls, ID",
      rating: 5,
      text: "Great service! They removed old appliances and furniture from our basement. The team was courteous and cleaned up perfectly after themselves.",
    },
    {
      name: "David Wilson",
      location: "Hayden, ID",
      rating: 5,
      text: "AT Hauling handled our office cleanout efficiently and professionally. Fair pricing and excellent customer service. A+ experience!",
    },
    {
      name: "Jennifer Brown",
      location: "Rathdrum, ID",
      rating: 5,
      text: "They helped with my elderly mother's estate cleanout. Very respectful and understanding during a difficult time. Thank you!",
    },
    {
      name: "Robert Davis",
      location: "Spirit Lake, ID",
      rating: 5,
      text: "Reliable and trustworthy service. They've helped with multiple projects over the years. Always my first call for hauling needs.",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">What Our Customers Say</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
              Don't just take our word for it - hear from satisfied customers throughout North Idaho who trust AT
              Hauling for their junk removal and hauling needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t border-border pt-4">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="bg-accent/10 rounded-lg p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">Join Our Satisfied Customers</h3>
              <p className="text-muted-foreground mb-6 text-balance">
                Experience the same reliable, professional service that has earned us these great reviews. Contact us
                today for your free estimate!
              </p>
              <div className="flex items-center justify-center space-x-2 text-lg font-semibold text-accent">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span>5.0 Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
