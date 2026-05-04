import { Award, Leaf, Lock, Clock } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Certified Therapists",
    description: "Our team of licensed professionals brings years of expertise and passion to every treatment.",
  },
  {
    icon: Leaf,
    title: "Organic Products",
    description: "We use only premium, organic products that are gentle on your skin and the environment.",
  },
  {
    icon: Lock,
    title: "Private Suites",
    description: "Enjoy complete privacy in our beautifully designed treatment rooms for ultimate relaxation.",
  },
  {
    icon: Clock,
    title: "10+ Years Excellence",
    description: "A decade of dedicated service, perfecting the art of wellness and client satisfaction.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm uppercase tracking-[0.2em] text-secondary mb-4 font-medium">
            Our Promise
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Why Choose Serenity
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We are committed to providing an unparalleled spa experience 
            that nurtures your well-being from the moment you arrive.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 rounded-full bg-card mx-auto flex items-center justify-center mb-6 shadow-sm">
                <feature.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
