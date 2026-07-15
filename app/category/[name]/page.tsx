import { articles } from "@/data/articles";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    name: string;
  }>;
};

export default async function CategoryPage({ params }: Props) {
  const { name } = await params;

  const category = decodeURIComponent(name);

  const filtered = articles.filter(
    (article) =>
      article.category.toLowerCase() === category.toLowerCase()
  );

  if (filtered.length === 0) {
    notFound();
  }

  return (
    <main className="max-w-7xl mx-auto px-8 py-20">
      <h1 className="text-5xl font-black mb-12">
        {category}
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map((article) => (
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
              <h2 className="text-2xl font-bold">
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