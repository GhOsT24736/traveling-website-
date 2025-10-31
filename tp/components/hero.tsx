export function Hero() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/placeholder.svg?height=600&width=1200&query=beautiful-mountain-landscape-sunset)",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 text-balance">Discover Your Next Adventure</h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl text-balance">
          Explore breathtaking destinations, book unforgettable experiences, and create memories that last a lifetime.
        </p>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full font-semibold transition">
          Start Exploring
        </button>
      </div>
    </section>
  )
}
