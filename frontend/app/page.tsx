import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <main className="flex w-full flex-1 flex-col items-center justify-center px-20 text-center">
        <h1 className="text-6xl font-bold">
          Welcome to Hasu Creations
        </h1>

        <p className="mt-3 text-2xl">
          Explore our amazing products
        </p>

        <div className="mt-6 flex max-w-4xl flex-wrap items-center justify-around sm:w-full">
          <Link href="/products" className="mt-6 w-96 rounded-xl border p-6 text-left hover:text-blue-600 focus:text-blue-600">
            <h3 className="text-2xl font-bold">Products &rarr;</h3>
            <p className="mt-4 text-xl">
              Discover all the products we offer.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
