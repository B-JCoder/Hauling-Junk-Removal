"use client"

import { Button } from "@/components/ui/button"

export function BeforeAfter() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const projects = [
    {
      title: "Garage Cleanout",
      before: "/cluttered-garage-full-of-junk-and-old-items.png",
      after: "/clean-empty-garage-organized-and-spacious.png",
    },
    {
      title: "Basement Clearing",
      before: "/messy-basement-with-old-furniture-and-boxes.png",
      after: "/clean-empty-basement-ready-for-use.png",
    },
    {
      title: "Yard Cleanup",
      before: "/yard-with-debris-old-appliances-and-junk.png",
      after: "/clean-yard-with-green-grass-and-trees.png",
    },
    {
      title: "Office Cleanout",
      before: "/cluttered-office-with-old-furniture-and-equipment.png",
      after: "/clean-empty-office-space-ready-for-renovation.png",
    },
  ]

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">See the Transformation</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
              From cluttered chaos to clean spaces - see how AT Hauling transforms properties throughout North Idaho
              with our professional junk removal services.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div key={index} className="bg-card rounded-lg shadow-lg overflow-hidden">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-6 text-center">{project.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-2 text-center">BEFORE</h4>
                      <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                        <img
                          src={project.before || "/placeholder.svg"}
                          alt={`Before ${project.title}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                          BEFORE
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-2 text-center">AFTER</h4>
                      <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                        <img
                          src={project.after || "/placeholder.svg"}
                          alt={`After ${project.title}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                          AFTER
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="bg-card rounded-lg p-8 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready for Your Transformation?</h3>
              <p className="text-muted-foreground mb-6 text-balance">
                Let us help you reclaim your space! Whether it's a single room or an entire property, we'll handle the
                heavy lifting so you can enjoy a clean, organized environment.
              </p>
              <Button onClick={scrollToContact} size="lg" className="bg-accent hover:bg-accent/90">
                Start Your Project Today
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
