"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useEffect } from "react";
import { products } from "@/data/products";

export default function OrderPage() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product");

  const [selectedProductSlug, setSelectedProductSlug] = useState(
    productSlug ?? ""
  );

  const selectedProduct = products.find(
    (product) => product.slug === selectedProductSlug
  );

  useEffect(() => {
    setSelectedProductSlug(productSlug ?? "");
  }, [productSlug]);

  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F0E8] px-6 text-[#352A40]">
        <div className="w-full max-w-xl text-center">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#352A40]/50">
            VÉRDE / Order
          </p>

          <h1 className="font-serif text-6xl leading-none md:text-8xl">
            Thank
            <br />
            <span className="italic">you.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-md leading-7 text-[#352A40]/65">
            Your order request has been received. This is a fictional
            prototype, so no actual order has been placed.
          </p>

          <Link
            href="/products"
            className="mt-10 inline-block rounded-full bg-[#352A40] px-8 py-4 text-sm text-[#F5F0E8] transition hover:-translate-y-1"
          >
            Back to collection
          </Link>
        </div>
      </main>
    );
  }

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
            href="/products"
            className="text-sm underline underline-offset-4 transition-opacity hover:opacity-50"
          >
            ← Collection
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20 md:px-10 md:py-28">
        <div className="grid gap-12 sm:gap-16 md:grid-cols-[1fr_0.8fr]">
          {/* LEFT */}
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#352A40]/50">
              VÉRDE / Order
            </p>

            <h1 className="font-serif text-5xl leading-[0.9] sm:text-6xl md:text-8xl">
              Let&apos;s make
              <br />
              something
              <br />
              <span className="italic">sweet.</span>
            </h1>

            <p className="mt-8 max-w-md leading-7 text-[#352A40]/65">
              Tell us where to send your VÉRDE favourites. This prototype
              demonstrates the ordering experience.
            </p>
          </div>

          {/* RIGHT */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-8"
          >
          </form>

          {/* DESSERT SELECTION */}
          <div className="rounded-3xl bg-[#5A4768] p-6 text-[#F5F0E8]">
            <p className="text-xs uppercase tracking-[0.25em] text-[#F5F0E8]/50">
              Choose your dessert
            </p>

            <div className="mt-5 space-y-3">
              {products.map((product) => {
                const isSelected = selectedProductSlug === product.slug;

                return (
                  <button
                    key={product.slug}
                    type="button"
                    onClick={() => setSelectedProductSlug(product.slug)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isSelected
                        ? "border-[#F5F0E8] bg-[#F5F0E8] text-[#352A40]"
                        : "border-[#F5F0E8]/15 hover:border-[#F5F0E8]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h2 className="font-serif text-2xl">
                          {product.name}
                        </h2>

                        <p
                          className={`mt-1 text-sm ${
                            isSelected
                              ? "text-[#352A40]/60"
                              : "text-[#F5F0E8]/50"
                          }`}
                        >
                          {product.ingredients.join(" · ")}
                        </p>
                      </div>

                      <p className="shrink-0 text-sm">
                        {product.price}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

            <div className="mt-4 flex items-center justify-between gap-5">
              {selectedProduct ? (
                <>
                  <div>
                    <h2 className="font-serif text-3xl">
                      {selectedProduct.name}
                    </h2>

                    <p className="mt-1 text-sm text-[#F5F0E8]/60">
                      {selectedProduct.ingredients.join(" · ")}
                    </p>
                  </div>

                  <p className="text-sm">
                    {selectedProduct.price}
                  </p>
                </>
              ) : (
                <div>
                  <h2 className="font-serif text-3xl">
                    Choose a dessert
                  </h2>

                  <p className="mt-1 text-sm text-[#F5F0E8]/60">
                    Select a dessert from our collection first.
                  </p>
                </div>
              )}
            </div>
            </div>

            {/* NAME */}
            <div>
              <label
                htmlFor="name"
                className="mb-3 block text-xs uppercase tracking-[0.25em] text-[#352A40]/50"
              >
                Your name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Jane Doe"
                className="w-full border-b border-[#352A40]/20 bg-transparent py-4 text-lg outline-none transition placeholder:text-[#352A40]/25 focus:border-[#352A40]"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="mb-3 block text-xs uppercase tracking-[0.25em] text-[#352A40]/50"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="hello@example.com"
                className="w-full border-b border-[#352A40]/20 bg-transparent py-4 text-lg outline-none transition placeholder:text-[#352A40]/25 focus:border-[#352A40]"
              />
            </div>

            {/* PHONE */}
            <div>
              <label
                htmlFor="phone"
                className="mb-3 block text-xs uppercase tracking-[0.25em] text-[#352A40]/50"
              >
                Phone
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+62 812..."
                className="w-full border-b border-[#352A40]/20 bg-transparent py-4 text-lg outline-none transition placeholder:text-[#352A40]/25 focus:border-[#352A40]"
              />
            </div>

            {/* QUANTITY */}
            <div>
              <label
                htmlFor="quantity"
                className="mb-3 block text-xs uppercase tracking-[0.25em] text-[#352A40]/50"
              >
                Quantity
              </label>

              <input
                id="quantity"
                name="quantity"
                type="number"
                min="1"
                max="20"
                defaultValue="1"
                className="w-full border-b border-[#352A40]/20 bg-transparent py-4 text-lg outline-none transition focus:border-[#352A40]"
              />
            </div>

            {/* NOTE */}
            <div>
              <label
                htmlFor="note"
                className="mb-3 block text-xs uppercase tracking-[0.25em] text-[#352A40]/50"
              >
                Additional note
              </label>

              <textarea
                id="note"
                name="note"
                rows={3}
                placeholder="Anything we should know?"
                className="w-full resize-none border-b border-[#352A40]/20 bg-transparent py-4 text-lg outline-none transition placeholder:text-[#352A40]/25 focus:border-[#352A40]"
              />
            </div>

            <button
              type="submit"
              disabled={!selectedProduct}
              className="w-full rounded-full bg-[#352A40] px-8 py-5 text-sm text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              Submit order request →
            </button>

            <p className="text-center text-xs leading-5 text-[#352A40]/40">
              Fictional portfolio project — no real order will be processed.
            </p>
      </section>
    </main>
  );
}