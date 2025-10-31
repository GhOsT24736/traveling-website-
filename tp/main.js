// Sample data for destinations
const destinations = [
  {
    id: 1,
    name: "Paris, France",
    region: "europe",
    image: "🗼",
    description: "Experience the magic of the City of Light",
    price: 1200,
    rating: 4.8,
    reviews: 324,
  },
  {
    id: 2,
    name: "Tokyo, Japan",
    region: "asia",
    image: "🗾",
    description: "Discover ancient temples and modern marvels",
    price: 1500,
    rating: 4.9,
    reviews: 456,
  },
  {
    id: 3,
    name: "New York, USA",
    region: "americas",
    image: "🗽",
    description: "The city that never sleeps awaits you",
    price: 1000,
    rating: 4.7,
    reviews: 512,
  },
  {
    id: 4,
    name: "Dubai, UAE",
    region: "asia",
    image: "🏙️",
    description: "Luxury and adventure in the desert",
    price: 1800,
    rating: 4.6,
    reviews: 289,
  },
  {
    id: 5,
    name: "Barcelona, Spain",
    region: "europe",
    image: "🏖️",
    description: "Art, culture, and Mediterranean beaches",
    price: 950,
    rating: 4.8,
    reviews: 378,
  },
  {
    id: 6,
    name: "Sydney, Australia",
    region: "asia",
    image: "🦘",
    description: "Iconic landmarks and stunning coastlines",
    price: 2000,
    rating: 4.9,
    reviews: 445,
  },
  {
    id: 7,
    name: "Cairo, Egypt",
    region: "africa",
    image: "🔺",
    description: "Explore ancient wonders and mysteries",
    price: 800,
    rating: 4.5,
    reviews: 267,
  },
  {
    id: 8,
    name: "Rio de Janeiro, Brazil",
    region: "americas",
    image: "🏔️",
    description: "Vibrant culture and breathtaking views",
    price: 1100,
    rating: 4.7,
    reviews: 334,
  },
]

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "New York, USA",
    text: "TravelHub made planning my dream vacation so easy! The prices were unbeatable and the customer service was fantastic.",
    avatar: "SJ",
  },
  {
    name: "Marco Rossi",
    location: "Milan, Italy",
    text: "I've used many travel websites, but TravelHub stands out. Great deals and reliable bookings every time!",
    avatar: "MR",
  },
  {
    name: "Yuki Tanaka",
    location: "Tokyo, Japan",
    text: "The personalized recommendations helped me discover hidden gems. Highly recommend TravelHub to all travelers!",
    avatar: "YT",
  },
  {
    name: "Emma Wilson",
    location: "London, UK",
    text: "Best travel platform I've found. Easy to use, great prices, and excellent support throughout my booking.",
    avatar: "EW",
  },
]

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle")
const navLinks = document.getElementById("navLinks")

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active")
  })
}

// Close menu when link is clicked
if (navLinks) {
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active")
    })
  })
}

// Populate featured destinations on home page
function populateFeaturedDestinations() {
  const grid = document.getElementById("destinationsGrid")
  if (!grid) return

  grid.innerHTML = destinations
    .slice(0, 6)
    .map(
      (dest) => `
        <div class="destination-card">
            <div class="destination-image">${dest.image}</div>
            <div class="destination-content">
                <h3>${dest.name}</h3>
                <p>${dest.description}</p>
                <div class="destination-footer">
                    <span class="rating">⭐ ${dest.rating} (${dest.reviews})</span>
                    <span class="price">$${dest.price}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Populate testimonials
function populateTestimonials() {
  const grid = document.getElementById("testimonialsGrid")
  if (!grid) return

  grid.innerHTML = testimonials
    .map(
      (testimonial) => `
        <div class="testimonial-card">
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <div class="author-avatar">${testimonial.avatar}</div>
                <div class="author-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.location}</p>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Search form handler
const searchForm = document.getElementById("searchForm")
if (searchForm) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const destination = document.getElementById("destination").value
    alert(`Searching for trips to ${destination}...`)
    // In a real app, this would redirect to destinations page with filters
  })
}

// Newsletter form handler
const newsletterForm = document.getElementById("newsletterForm")
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const email = newsletterForm.querySelector('input[type="email"]').value
    alert(`Thank you for subscribing with ${email}!`)
    newsletterForm.reset()
  })
}

// Auth buttons
const loginBtn = document.getElementById("loginBtn")
const signupBtn = document.getElementById("signupBtn")

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    alert("Login functionality would be implemented here")
  })
}

if (signupBtn) {
  signupBtn.addEventListener("click", () => {
    alert("Sign up functionality would be implemented here")
  })
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  populateFeaturedDestinations()
  populateTestimonials()
})
