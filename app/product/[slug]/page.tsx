import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#352A40]">
      {/* NAVBAR */}
      <nav className="border-b border-[#352A40]/10 px-6 md:px-10">
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="font-serif text-3xl transition-opacity hover:opacity-60"
          >
            VÉRDE
          </Link>

          <Link
            href="/products"
            className="text-sm underline underline-offset-4 transition-opacity hover:opacity-50"
          >
            Collection
          </Link>
        </div>
      </nav>

      {/* PRODUCT */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 md:px-10 md:py-24">
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
          {/* IMAGE */}
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem]"
            style={{ backgroundColor: product.accent }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />

            <div className="absolute left-6 top-6 rounded-full bg-[#F5F0E8]/90 px-5 py-2 text-xs backdrop-blur-sm">
              {product.category}
            </div>
          </div>

          {/* INFORMATION */}
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#352A40]/50">
              VÉRDE / {product.category}
            </p>

            <h1 className="font-serif text-5xl leading-[0.9] tracking-tight sm:text-6xl md:text-8xl">
              {product.name}
            </h1>

            <div className="my-8 h-px w-full bg-[#352A40]/10" />

            <p className="max-w-lg text-lg leading-8 text-[#352A40]/70">
              {product.description}
            </p>

            {/* INGREDIENTS */}
            <div className="mt-10">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#352A40]/50">
                Notes
              </p>

              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="rounded-full border border-[#352A40]/15 px-4 py-2 text-sm"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            {/* PRICE + CTA */}
            <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-serif text-3xl">
                {product.price}
              </p>

              <Link
                href={`/order?product=${product.slug}`}
                className="inline-block rounded-full bg-[#352A40] px-8 py-4 text-sm text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Add to order →
              </Link>
            </div>

            <Link
              href="/products"
              className="mt-10 inline-block text-sm text-[#352A40]/60 underline underline-offset-4 transition-opacity hover:opacity-50"
            >
              ← Back to collection
            </Link>
          </div>
        </div>
      </section>

      {/* OTHER PRODUCTS */}
      <section className="border-t border-[#352A40]/10 px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#352A40]/50">
            You may also like
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {products
              .filter((item) => item.id !== product.id)
              .slice(0, 3)
              .map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.slug}`}
                  className="group"
                >
                  <div
                    className="aspect-[4/5] overflow-hidden rounded-3xl"
                    style={{ backgroundColor: item.accent }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4 flex justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-sm text-[#352A40]/50">
                        {item.category}
                      </p>
                    </div>

                    <p className="text-sm">
                      {item.price}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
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