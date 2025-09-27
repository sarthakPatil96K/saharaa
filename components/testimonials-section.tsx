import { Card, CardContent } from "@/components/ui/card"

export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "SAHARA helped me realize I wasn't alone in my struggles. The peer support community is incredibly understanding and supportive.",
      author: "Sarah M.",
      role: "Psychology Student",
    },
    {
      quote:
        "The anonymous chat feature was exactly what I needed when I was going through a difficult time. It felt safe to open up.",
      author: "Alex K.",
      role: "Engineering Student",
    },
    {
      quote:
        "The mental health tracker helped me identify patterns in my mood and develop better coping strategies. It's been life-changing.",
      author: "Jordan L.",
      role: "Pre-Med Student",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Student <span className="text-primary">Voices</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Hear from students who have found support and healing through SAHARA.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-8">
                <blockquote className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
