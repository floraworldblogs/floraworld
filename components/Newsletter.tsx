export default function Newsletter() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="rounded-[40px] bg-green-800 text-white p-16 text-center">

        <p className="uppercase tracking-[0.4em] text-green-200 mb-4">
          Join FloraWorld
        </p>

        <h2 className="text-5xl font-bold">
          Never Miss a Gardening Tip
        </h2>

        <p className="max-w-2xl mx-auto mt-6 text-lg text-green-100">
          Get weekly gardening tips, plant care guides, seasonal advice,
          and exclusive articles delivered straight to your inbox.
        </p>

        <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">

          <input
            type="email"
            placeholder="Enter your email"
            className="bg-white text-black rounded-full px-6 py-4 w-full md:w-[420px] outline-none"
          />

          <button className="bg-white text-green-800 font-semibold px-8 py-4 rounded-full hover:bg-green-100 transition">
            Subscribe
          </button>

        </div>

      </div>

    </section>
  );
}