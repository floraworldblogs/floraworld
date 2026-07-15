const categories = [
  {
    name: "Indoor Plants",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Flowers",
    image:
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Plant Care",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <h2 className="text-5xl font-bold mb-12">
        Browse Categories
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {categories.map((category) => (

          <div
            key={category.name}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
          >

            <img
              src={category.image}
              alt={category.name}
              className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition"></div>

            <div className="absolute bottom-8 left-8">

              <h3 className="text-white text-3xl font-bold">

                {category.name}

              </h3>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}