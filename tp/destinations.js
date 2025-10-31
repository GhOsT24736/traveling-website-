// Filter functionality for destinations page
const destinations = [
  { name: "Paris", region: "Europe", price: 3000, rating: 4.5, reviews: 1200 },
  { name: "Tokyo", region: "Asia", price: 7000, rating: 4.8, reviews: 2500 },
  { name: "New York", region: "North America", price: 5000, rating: 4.2, reviews: 1800 },
  { name: "Sydney", region: "Oceania", price: 6000, rating: 4.7, reviews: 2000 },
  { name: "Rome", region: "Europe", price: 2500, rating: 4.0, reviews: 1500 },
]

let filteredDestinations = [...destinations]

const regionFilters = document.querySelectorAll(".region-filter")
const priceRange = document.getElementById("priceRange")
const priceValue = document.getElementById("priceValue")
const ratingFilter = document.getElementById("ratingFilter")
const resetFiltersBtn = document.getElementById("resetFilters")

// Update price display
if (priceRange) {
  priceRange.addEventListener("input", (e) => {
    priceValue.textContent = e.target.value
    applyFilters()
  })
}

// Region filter
regionFilters.forEach((filter) => {
  filter.addEventListener("change", applyFilters)
})

// Rating filter
if (ratingFilter) {
  ratingFilter.addEventListener("change", applyFilters)
}

// Reset filters
if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    regionFilters.forEach((filter) => (filter.checked = false))
    if (priceRange) priceRange.value = 5000
    if (priceValue) priceValue.textContent = 5000
    if (ratingFilter) ratingFilter.value = ""
    applyFilters()
  })
}

function applyFilters() {
  const selectedRegions = Array.from(regionFilters)
    .filter((filter) => filter.checked)
    .map((filter) => filter.value)

  const maxPrice = priceRange ? Number.parseInt(priceRange.value) : 5000
  const minRating = ratingFilter ? Number.parseFloat(ratingFilter.value) : 0

  filteredDestinations = destinations.filter((dest) => {
    const regionMatch = selectedRegions.length === 0 || selectedRegions.includes(dest.region)
    const priceMatch = dest.price <= maxPrice
    const ratingMatch = minRating === "" || dest.rating >= minRating

    return regionMatch && priceMatch && ratingMatch
  })

  displayDestinations()
}

function displayDestinations() {
  const grid = document.getElementById("allDestinations")
  if (!grid) return

  if (filteredDestinations.length === 0) {
    grid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No destinations found matching your filters.</p>'
    return
  }

  grid.innerHTML = filteredDestinations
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

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  displayDestinations()
})
