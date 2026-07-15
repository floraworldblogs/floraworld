export default function FeaturedArticle() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="grid lg:grid-cols-2 gap-14 items-center">

        {/* Image */}

        <div className="overflow-hidden rounded-3xl">

          <img
            src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1200&q=80"
            alt="Rose Garden"
            className="w-full h-[550px] object-cover hover:scale-105 transition duration-700"
          />

        </div>

        {/* Text */}

        <div>

          <p className="uppercase tracking-[0.3em] text-green-700 text-sm font-semibold">

            Featured Story

          </p>

          <h2 className="text-5xl font-bold mt-6 leading-tight">

            How To Grow Beautiful Roses At Home

          </h2>

          <p className="text-gray-600 mt-8 text-lg leading-8">

            Growing roses doesn't have to be difficult.
            Learn how to choose the right variety,
            prepare your soil, water correctly,
            and enjoy healthy blooms throughout the year.

          </p>

          <button className="mt-10 bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full transition">

            Read Full Article

          </button>

        </div>

      </div>

    </section>
  );
}