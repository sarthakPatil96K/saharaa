import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            About <span className="text-primary">SAHARA</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            SAHARA was created with a simple but powerful mission: to ensure no student faces mental health challenges
            alone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We believe that mental health support should be accessible, understanding, and tailored to the unique
                  challenges students face. SAHARA provides a comprehensive platform where students can find peer
                  support, professional resources, and tools to manage their mental wellness.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our community-driven approach ensures that every student feels heard, supported, and empowered to take
                  control of their mental health journey.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div className="bg-primary/10 p-6 rounded-lg">
              <h4 className="text-xl font-semibold text-primary mb-2">Safe & Confidential</h4>
              <p className="text-muted-foreground">
                Your privacy and safety are our top priorities. All interactions are secure and confidential.
              </p>
            </div>

            <div className="bg-accent/20 p-6 rounded-lg">
              <h4 className="text-xl font-semibold text-primary mb-2">Peer-to-Peer Support</h4>
              <p className="text-muted-foreground">
                Connect with fellow students who understand your experiences and challenges.
              </p>
            </div>

            <div className="bg-primary/10 p-6 rounded-lg">
              <h4 className="text-xl font-semibold text-primary mb-2">Professional Resources</h4>
              <p className="text-muted-foreground">
                Access to qualified mental health professionals and evidence-based resources.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
