import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/20"></div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full animate-float"></div>
      <div
        className="absolute top-40 right-20 w-16 h-16 bg-accent/30 rounded-full animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute bottom-40 left-20 w-12 h-12 bg-primary/15 rounded-full animate-float"
        style={{ animationDelay: "4s" }}
      ></div>
      <div
        className="absolute bottom-20 right-10 w-24 h-24 bg-accent/20 rounded-full animate-float"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
          {"You're Not Alone. "}
          <span className="text-primary">SAHARA</span>
          {" is Here for You."}
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
          Your safe space for mental health support, guidance, and peer connection.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg">
            Get Support
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-3 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}
