import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const destinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    image: "/tropical-beach-bali-sunset.jpg",
    rating: 4.8,
    reviews: 324,
    price: "$899",
    description: "Experience tropical paradise with pristine beaches and ancient temples",
  },
  {
    id: 2,
    name: "Paris, France",
    image: "/eiffel-tower-paris-night.jpg",
    rating: 4.9,
    reviews: 512,
    price: "$1,299",
    description: "The city of love awaits with iconic landmarks and world-class cuisine",
  },
  {
    id: 3,
    name: "Tokyo, Japan",
    image: "/tokyo-skyline-neon-lights.jpg",
    rating: 4.7,
    reviews: 287,
    price: "$1,099",
    description: "Discover the perfect blend of ancient tradition and modern innovation",
  },
  {
    id: 4,
    name: "New York, USA",
    image: "/new-york-city-skyline-manhattan.jpg",
    rating: 4.6,
    reviews: 456,
    price: "$799",
    description: "The city that never sleeps offers endless entertainment and culture",
  },
]

export function FeaturedDestinations() {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Destinations</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our handpicked collection of the world's most beautiful destinations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination) => (
            <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={destination.image || "/placeholder.svg"}
                  alt={destination.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-foreground mb-2">{destination.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{destination.description}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="fill-primary text-primary" />
                    <span className="font-semibold text-foreground">{destination.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({destination.reviews} reviews)</span>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">{destination.price}</span>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    View Details
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
