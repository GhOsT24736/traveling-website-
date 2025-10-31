// Booking form functionality
const bookingForm = document.getElementById("bookingForm")
let currentStep = 1

// Update booking summary
function updateSummary() {
  document.getElementById("summaryDestination").textContent = document.getElementById("tripDestination").value || "-"
  document.getElementById("summaryCheckIn").textContent = document.getElementById("tripCheckIn").value || "-"
  document.getElementById("summaryCheckOut").textContent = document.getElementById("tripCheckOut").value || "-"
  document.getElementById("summaryGuests").textContent = document.getElementById("tripGuests").value || "-"
  document.getElementById("summaryType").textContent = document.getElementById("tripType").value || "-"

  // Calculate price (simple calculation)
  const guests = Number.parseInt(document.getElementById("tripGuests").value) || 1
  const basePrice = 500
  const totalPrice = basePrice * guests
  document.getElementById("summaryPrice").textContent = `$${totalPrice}`
}

// Update summary on input change
if (bookingForm) {
  bookingForm.addEventListener("input", updateSummary)
}

// Step navigation
function nextStep(step) {
  if (validateStep(currentStep)) {
    currentStep = step
    showStep(step)
    updateSummary()
  }
}

function prevStep(step) {
  currentStep = step
  showStep(step)
}

function showStep(step) {
  document.querySelectorAll(".booking-step").forEach((s) => {
    s.classList.add("hidden")
  })
  document.getElementById(`step${step}`).classList.remove("hidden")
  window.scrollTo(0, 0)
}

function validateStep(step) {
  const inputs = document.querySelectorAll(`#step${step} input[required], #step${step} select[required]`)
  let isValid = true

  inputs.forEach((input) => {
    if (!input.value) {
      input.style.borderColor = "var(--error)"
      isValid = false
    } else {
      input.style.borderColor = ""
    }
  })

  if (!isValid) {
    alert("Please fill in all required fields")
  }

  return isValid
}

// Form submission
if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault()

    if (validateStep(3)) {
      const formData = {
        destination: document.getElementById("tripDestination").value,
        checkIn: document.getElementById("tripCheckIn").value,
        checkOut: document.getElementById("tripCheckOut").value,
        guests: document.getElementById("tripGuests").value,
        tripType: document.getElementById("tripType").value,
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value,
        country: document.getElementById("country").value,
      }

      console.log("Booking submitted:", formData)
      alert("Booking completed successfully! Confirmation email sent to " + formData.email)
      bookingForm.reset()
      currentStep = 1
      showStep(1)
    }
  })
}

// Format card number input
const cardNumberInput = document.getElementById("cardNumber")
if (cardNumberInput) {
  cardNumberInput.addEventListener("input", (e) => {
    const value = e.target.value.replace(/\s/g, "")
    const formattedValue = value.replace(/(\d{4})/g, "$1 ").trim()
    e.target.value = formattedValue
  })
}

// Format expiry input
const expiryInput = document.getElementById("expiry")
if (expiryInput) {
  expiryInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "")
    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4)
    }
    e.target.value = value
  })
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  updateSummary()
})
