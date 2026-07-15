export default function AboutPage() {
  return (
    <main className="max-w-5xl mx-auto px-8 py-20">

      <p className="uppercase tracking-[0.3em] text-green-700 text-sm">
        About FloraWorld
      </p>

      <h1 className="text-6xl font-black mt-6">
        Helping People Grow Better Gardens
      </h1>

      <p className="mt-10 text-xl text-gray-700 leading-10">
        FloraWorld is an online gardening magazine dedicated to helping
        gardeners of all experience levels grow healthier plants,
        beautiful flowers, thriving vegetables, and greener homes.
      </p>

      <div className="grid md:grid-cols-2 gap-12 mt-20">

        <div>
          <h2 className="text-3xl font-bold mb-6">
            Our Mission
          </h2>

          <p className="text-gray-600 leading-8">
            We publish practical, reliable, and easy-to-follow gardening
            guides to make gardening enjoyable for everyone.
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">
            What You'll Find
          </h2>

          <ul className="space-y-4 text-gray-600">
            <li>✓ Plant Care Guides</li>
            <li>✓ Indoor Plant Tips</li>
            <li>✓ Flower Gardening</li>
            <li>✓ Vegetable Gardening</li>
            <li>✓ Seasonal Gardening Advice</li>
          </ul>
        </div>

      </div>

    </main>
  );
}