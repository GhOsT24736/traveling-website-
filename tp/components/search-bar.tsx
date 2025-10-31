"use client"

import { useState } from "react"
import { Search, MapPin, Calendar, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SearchBar() {
  const [destination, setDestination] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("1")

  return (
    <section className="bg-background py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card rounded-2xl shadow-lg p-6 md:p-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">Find Your Perfect Trip</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Destination */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-foreground mb-2">Destination</label>
              <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-3">
                <MapPin size={20} className="text-primary" />
                <input
                  type="text"
                  placeholder="Where to?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="bg-transparent outline-none flex-1 text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Check-in */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-foreground mb-2">Check-in</label>
              <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-3">
                <Calendar size={20} className="text-primary" />
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="bg-transparent outline-none flex-1 text-foreground"
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-foreground mb-2">Check-out</label>
              <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-3">
                <Calendar size={20} className="text-primary" />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="bg-transparent outline-none flex-1 text-foreground"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-foreground mb-2">Guests</label>
              <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-3">
                <Users size={20} className="text-primary" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="bg-transparent outline-none flex-1 text-foreground"
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Button */}
            <div className="flex flex-col justify-end">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg font-semibold">
                <Search size={20} className="mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
