import Link from "next/link";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#352A40]">
      {/* HEADER */}
      <header className="border-b border-[#352A40]/10 px-6 md:px-10">
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="font-serif text-3xl transition-opacity hover:opacity-60"
          >
            VÉRDE
          </Link>

          <Link
            href="/"
            className="text-sm underline underline-offset-4 transition-opacity hover:opacity-50"
          >
            Back home
          </Link>
        </div>
      </header>

      {/* TITLE */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#352A40]/50">
          VÉRDE / Collection
        </p>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h1 className="max-w-4xl font-serif text-5xl leading-[0.92] tracking-tight sm:text-6xl md:text-8xl">
            Something
            <br />
            <span className="italic">sweet.</span>
          </h1>

          <p className="max-w-sm text-sm leading-6 text-[#352A40]/60">
            A collection of desserts shaped by texture, colour and unexpected
            combinations.
          </p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 pb-32 md:px-10">
        <div className="mt-14 grid gap-x-6 gap-y-16 sm:mt-16 md:grid-cols-2">
          {products.map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className={`group block ${
                index % 2 === 1 ? "md:mt-24" : ""
              }`}
            >
              <div
                className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]"
                style={{ backgroundColor: product.accent }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute left-5 top-5 rounded-full bg-[#F5F0E8]/90 px-4 py-2 text-xs backdrop-blur-sm">
                  {product.category}
                </div>

                <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#352A40] text-lg text-[#F5F0E8] opacity-0 transition-all duration-500 group-hover:opacity-100">
                  ↗
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h2 className="font-serif text-3xl transition-opacity group-hover:opacity-60">
                    {product.name}
                  </h2>

                  <p className="mt-2 text-sm text-[#352A40]/50">
                    {product.ingredients.join(" · ")}
                  </p>
                </div>

                <p className="text-sm">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#352A40]/10 px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl justify-between gap-5 text-sm">
          <p className="font-serif text-xl">VÉRDE</p>

          <p className="text-[#352A40]/50">
            Contemporary Dessert House
          </p>
        </div>
      </footer>
    </main>
  );
}