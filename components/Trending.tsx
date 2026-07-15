import Link from "next/link";
import { articles } from "@/data/articles";

export default function Trending() {
  const featured = articles[0];
  const sidebar = articles.slice(1);

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="flex items-center justify-between mb-10">

        <div>

          <p className="uppercase tracking-[0.35em] text-green-700 text-sm">
            Trending
          </p>

          <h2 className="text-5xl font-black mt-2">
            This Week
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

        {/* Featured */}

        <Link
          href={`/blog/${featured.slug}`}
          className="lg:col-span-2 group"
        >

          <div className="overflow-hidden rounded-[32px]">

            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-[520px] object-cover group-hover:scale-105 transition duration-700"
            />

          </div>

          <div className="mt-8">

            <span className="uppercase text-sm tracking-[0.3em] text-green-700">

              Editor's Pick

            </span>

            <h3 className="text-5xl font-black mt-4 group-hover:text-green-700 transition">

              {featured.title}

            </h3>

            <p className="text-gray-600 mt-6 text-lg leading-8">

              {featured.excerpt}

            </p>

          </div>

        </Link>

        {/* Sidebar */}

        <div className="space-y-8">

          {sidebar.map((article) => (

            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="flex gap-5 group"
            >

              <img
                src={article.image}
                alt={article.title}
                className="w-36 h-36 rounded-2xl object-cover"
              />

              <div>

                <p className="uppercase text-xs tracking-widest text-green-700">

                  {article.category}

                </p>

                <h3 className="font-bold text-xl mt-3 group-hover:text-green-700 transition">

                  {article.title}

                </h3>

                <p className="text-gray-500 mt-3 text-sm">

                  {article.readingTime}

                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}