import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-8">

        <Link href="/" className="text-3xl font-bold tracking-tight">
          Flora<span className="text-green-700">World</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10 text-[15px] font-medium text-gray-700">

          <Link href="/">Home</Link>

          <Link href="/blog">Articles</Link>

          <Link href="/category/Indoor%20Plants">Categories</Link>

          <Link href="/about">About</Link>

          <Link href="/contact">Contact</Link>

        </nav>

        <Link
          href="/search"
          className="rounded-full border border-green-700 px-5 py-2.5 text-green-700 hover:bg-green-700 hover:text-white transition"
        >
          Search
        </Link>

      </div>
    </header>
  );
}