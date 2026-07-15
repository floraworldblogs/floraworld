"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { articles } from "@/data/articles";

export default function SearchPage() {
  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    if (!search.trim()) return articles;

    return articles.filter((article) => {
      const term = search.toLowerCase();

      return (
        article.title.toLowerCase().includes(term) ||
        article.category.toLowerCase().includes(term) ||
        article.excerpt.toLowerCase().includes(term)
      );
    });
  }, [search]);

  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      <p className="uppercase tracking-[0.3em] text-green-700 text-sm">
        Search
      </p>

      <h1 className="text-6xl font-black mt-4">
        Find Gardening Guides
      </h1>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search plants, flowers, vegetables..."
        className="w-full mt-10 border rounded-2xl p-5 text-lg outline-none focus:ring-2 focus:ring-green-700"
      />

      <p className="mt-6 text-gray-500">
        {filteredArticles.length} article(s) found
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">

        {filteredArticles.map((article) => (

          <Link
            key={article.id}
            href={`/blog/${article.slug}`}
            className="rounded-3xl overflow-hidden border hover:shadow-xl transition"
          >

            <img
              src={article.image}
              alt={article.title}
              className="w-full h-72 object-cover"
            />

            <div className="p-6">

              <p className="uppercase text-green-700 text-sm">

                {article.category}

              </p>

              <h2 className="text-2xl font-bold mt-3">

                {article.title}

              </h2>

              <p className="text-gray-600 mt-4">

                {article.excerpt}

              </p>

            </div>

          </Link>

        ))}

      </div>

    </main>
  );
}