"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // You can integrate with your preferred form handling service
    alert("Thank you for your message! We'll get back to you soon.")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Get Your Free Estimate Today
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
              Ready to reclaim your space? Contact AT Hauling for a free, no-obligation quote. We're here to help with
              all your junk removal and hauling needs in North Idaho.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                <Card className="bg-card shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center text-foreground">
                      <Phone className="w-5 h-5 mr-2 text-accent" />
                      Call Us
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-2">Ready to help you right now</p>
                    <a
                      href="tel:+12083047792"
                      className="text-lg font-semibold text-accent hover:text-accent/80 transition-colors"
                    >
                      (208) 304-7792
                    </a>
                  </CardContent>
                </Card>

                <Card className="bg-card shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center text-foreground">
                      <Mail className="w-5 h-5 mr-2 text-accent" />
                      Email Us
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-2">Send us your questions</p>
                    <a
                      href="mailto:athaulingservices@gmail.com"
                      className="text-accent hover:text-accent/80 transition-colors break-all"
                    >
                      athaulingservices@gmail.com
                    </a>
                  </CardContent>
                </Card>

                <Card className="bg-card shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center text-foreground">
                      <MapPin className="w-5 h-5 mr-2 text-accent" />
                      Service Area
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-2">Proudly serving</p>
                    <p className="font-semibold text-foreground">North Idaho</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Sandpoint, Coeur d'Alene, Post Falls, Hayden, Rathdrum, and surrounding areas
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-card shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center text-foreground">
                      <Clock className="w-5 h-5 mr-2 text-accent" />
                      Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monday - Friday:</span>
                        <span className="font-semibold text-foreground">7:00 AM - 7:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Saturday:</span>
                        <span className="font-semibold text-foreground">8:00 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sunday:</span>
                        <span className="font-semibold text-foreground">Emergency Only</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="bg-card shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">Request Your Free Quote</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you with a personalized estimate within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-foreground">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                          className="mt-1"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-foreground">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                          className="mt-1"
                          placeholder="(208) 555-0123"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-foreground">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                        className="mt-1"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="service" className="text-foreground">
                        Service Needed *
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("service", value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="junk-removal">Junk Removal</SelectItem>
                          <SelectItem value="furniture-hauling">Furniture & Appliance Haul-away</SelectItem>
                          <SelectItem value="garage-cleanup">Garage/Yard Cleanup</SelectItem>
                          <SelectItem value="property-cleanup">Property Cleanup</SelectItem>
                          <SelectItem value="small-moving">Small-Scale Moving</SelectItem>
                          <SelectItem value="custom-job">Custom Job</SelectItem>
                          <SelectItem value="not-sure">Not Sure - Need Consultation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-foreground">
                        Project Details
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className="mt-1"
                        rows={4}
                        placeholder="Please describe your project, including location, approximate size, and any special requirements..."
                      />
                    </div>

                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-lg py-6" size="lg">
                      Get My Free Quote
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      * Required fields. We respect your privacy and will never share your information.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="mt-16 text-center">
            <div className="bg-accent/10 rounded-lg p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">Need Emergency Service?</h3>
              <p className="text-muted-foreground mb-6 text-balance">
                We understand that sometimes junk removal can't wait. For urgent situations, call us directly and we'll
                do our best to accommodate same-day service.
              </p>
              <Button
                onClick={() => (window.location.href = "tel:+12083047792")}
                size="lg"
                className="bg-accent hover:bg-accent/90"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: (208) 304-7792
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
