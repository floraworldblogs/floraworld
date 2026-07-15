export default function ContactPage() {
  return (
    <main className="max-w-5xl mx-auto px-8 py-20">

      <p className="uppercase tracking-[0.3em] text-green-700 text-sm">
        Contact
      </p>

      <h1 className="text-6xl font-black mt-6">
        We'd Love To Hear From You
      </h1>

      <p className="mt-8 text-xl text-gray-600 max-w-3xl">
        Have a gardening question, feedback, or a collaboration idea?
        Send us a message and we'll get back to you as soon as possible.
      </p>

      <form className="mt-16 space-y-8">

        <div>
          <label className="block mb-2 font-semibold">
            Name
          </label>

          <input
            type="text"
            className="w-full border rounded-xl p-4"
            placeholder="Your Name"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            Email
          </label>

          <input
            type="email"
            className="w-full border rounded-xl p-4"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            Message
          </label>

          <textarea
            rows={7}
            className="w-full border rounded-xl p-4"
            placeholder="Write your message..."
          />
        </div>

        <button
          className="bg-green-700 text-white px-8 py-4 rounded-full hover:bg-green-800 transition"
        >
          Send Message
        </button>

      </form>

    </main>
  );
}