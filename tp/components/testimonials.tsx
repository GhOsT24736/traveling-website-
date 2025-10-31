import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Adventure Enthusiast",
    image: "/woman-profile-avatar.jpg",
    text: "Wanderlust made planning my Southeast Asia trip incredibly easy. The recommendations were spot-on!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Business Traveler",
    image: "/man-profile-avatar.jpg",
    text: "The best travel platform I've used. Great deals and excellent customer support throughout my journey.",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "Family Traveler",
    image: "/woman-smiling-profile-avatar.jpg",
    text: "Finding family-friendly activities and accommodations was so simple. Highly recommended!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Travelers Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of happy travelers who've used Wanderlust
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
