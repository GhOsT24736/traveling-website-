import { Card } from "@/components/ui/card"
import { Plane, MapPin, Users, Shield } from "lucide-react"

const features = [
  {
    icon: Plane,
    title: "Easy Booking",
    description: "Book flights, hotels, and activities in just a few clicks with our intuitive platform",
  },
  {
    icon: MapPin,
    title: "Curated Experiences",
    description: "Discover unique local experiences and hidden gems recommended by travel experts",
  },
  {
    icon: Users,
    title: "Travel Community",
    description: "Connect with fellow travelers, share tips, and get personalized recommendations",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "24/7 customer support and secure payment options for peace of mind",
  },
]

export function Features() {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Wanderlust?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need for the perfect travel experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon size={24} className="text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
