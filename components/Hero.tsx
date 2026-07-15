import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-[88vh] flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=2200&q=80')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">

        <div className="max-w-3xl">

          <span className="inline-block rounded-full bg-white/15 px-5 py-2 text-sm text-white backdrop-blur-md border border-white/20">
            🌿 Trusted Gardening Guides
          </span>

          <h1 className="mt-8 text-6xl md:text-8xl font-black text-white leading-[1.05]">
            Grow a
            <br />
            Beautiful Garden
          </h1>

          <p className="mt-8 text-xl text-gray-200 leading-9 max-w-2xl">
            Practical gardening guides, plant care advice,
            seasonal tips, and expert knowledge to help every
            gardener grow with confidence.
          </p>

          {/* Search */}

          <div className="mt-12 flex bg-white rounded-full p-2 shadow-2xl max-w-xl">

            <input
              type="text"
              placeholder="Search articles..."
              className="flex-1 px-6 outline-none rounded-full"
            />

            <Link
              href="/search"
              className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full transition"
            >
              Search
            </Link>

          </div>

          {/* Buttons */}

          <div className="flex gap-5 mt-10">

            <Link
              href="/blog"
              className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full font-semibold transition"
            >
              Explore Articles
            </Link>

            <Link
              href="/about"
              className="border border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition"
            >
              Learn More
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}