import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, MessageCircle, Activity, Shield } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Users,
      title: "Peer-to-Peer Support",
      description:
        "Connect with fellow students who understand your journey. Share experiences, offer support, and build meaningful connections in a safe environment.",
    },
    {
      icon: MessageCircle,
      title: "Anonymous Chat",
      description:
        "Sometimes you need to talk without revealing your identity. Our anonymous chat feature provides a safe space to express yourself freely.",
    },
    {
      icon: Activity,
      title: "Mental Health Tracker",
      description:
        "Monitor your mental wellness with our intuitive tracking tools. Set goals, track progress, and celebrate your achievements along the way.",
    },
    {
      icon: Shield,
      title: "Counseling Resources",
      description:
        "Access professional mental health resources, including crisis support, therapy referrals, and evidence-based self-help materials.",
    },
  ]

  return (
    <section id="support" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            How <span className="text-primary">SAHARA</span> Supports You
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Our comprehensive platform offers multiple ways to support your mental health journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
