import Link from "next/link";
import { articles } from "@/data/articles";

export default function LatestArticles() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="flex items-end justify-between mb-16">

        <div>

          <p className="uppercase tracking-[0.35em] text-green-700 text-sm font-semibold">
            Latest Stories
          </p>

          <h2 className="text-5xl font-black mt-3">
            Fresh From FloraWorld
          </h2>

        </div>

        <Link
          href="/blog"
          className="text-green-700 font-semibold hover:underline"
        >
          View all →
        </Link>

      </div>

      <div className="grid lg:grid-cols-3 gap-10">

        {articles.map((article) => (

          <Link
            key={article.id}
            href={`/blog/${article.slug}`}
            className="group"
          >

            <article className="overflow-hidden rounded-[30px] bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition duration-500">

              <div className="overflow-hidden">

                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition duration-700"
                />

              </div>

              <div className="p-8">

                <div className="flex items-center justify-between">

                  <span className="text-xs uppercase tracking-[0.3em] text-green-700 font-semibold">
                    {article.category}
                  </span>

                  <span className="text-sm text-gray-400">
                    {article.readingTime}
                  </span>

                </div>

                <h3 className="text-3xl font-black mt-5 leading-tight group-hover:text-green-700 transition">

                  {article.title}

                </h3>

                <p className="text-gray-600 mt-5 leading-8">

                  {article.excerpt}

                </p>

                <div className="mt-8 flex items-center justify-between">

                  <span className="text-sm text-gray-500">

                    {article.author}

                  </span>

                  <span className="text-green-700 font-semibold">

                    Read →

                  </span>

                </div>

              </div>

            </article>

          </Link>

        ))}

      </div>

    </section>
  );
}