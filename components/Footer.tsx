export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <h2 className="text-3xl font-bold">
          FloraWorld
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl">
          Helping gardeners grow healthier plants through practical,
          easy-to-follow guides and expert advice.
        </p>

        <div className="border-t border-gray-700 mt-10 pt-8 flex flex-col md:flex-row justify-between">

          <p className="text-gray-500">
            © 2026 FloraWorld. All rights reserved.
          </p>

          <div className="flex gap-8 mt-4 md:mt-0">

            <a href="#">Privacy</a>

            <a href="#">Terms</a>

            <a href="#">Contact</a>

          </div>

        </div>

      </div>

    </footer>
  );
}