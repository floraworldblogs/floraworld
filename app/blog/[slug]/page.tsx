import { articles } from "@/data/articles";
import { notFound } from "next/navigation";
import { Metadata } from "next";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="max-w-4xl mx-auto px-8 py-20">

      <p className="uppercase tracking-[0.3em] text-green-700 text-sm">
        {article.category}
      </p>

      <h1 className="text-6xl font-black mt-5 leading-tight">
        {article.title}
      </h1>

      <div className="flex gap-6 mt-6 text-gray-500">

        <span>{article.author}</span>

        <span>•</span>

        <span>{article.date}</span>

        <span>•</span>

        <span>{article.readingTime}</span>

      </div>

      <img
        src={article.image}
        alt={article.title}
        className="w-full rounded-3xl mt-12"
      />

      <article className="prose prose-lg max-w-none mt-12 whitespace-pre-line">

        {article.content}

      </article>

    </main>
  );
}