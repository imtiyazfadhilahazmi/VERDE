import Navbar from "./components/navbar";

export default function Home() {
  return (
    <main
      id="top"
      className="min-h-screen overflow-hidden bg-[#F5F0E8] text-[#352A40]"
    >
      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20 md:px-10">
        <div className="absolute -right-32 top-32 h-80 w-80 animate-pulse rounded-full bg-[#A8B82A]/30 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 py-20 md:grid-cols-2 md:py-28">
          {/* LEFT */}
          <div className="animate-[fadeUp_0.8s_ease-out]">
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#352A40]/60">
              Contemporary Dessert House
            </p>

            <h1 className="max-w-3xl font-serif text-7xl leading-[0.9] tracking-[-0.04em] md:text-8xl lg:text-[9rem]">
              Taste
              <br />
              <span className="italic">the</span>
              <br />
              unexpected.
            </h1>

            <p className="mt-8 max-w-md text-base leading-7 text-[#352A40]/70">
              Desserts shaped by colour, texture and unexpected
              combinations — made for slow moments and sweet memories.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#collection"
                className="rounded-full bg-[#352A40] px-7 py-3 text-sm text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Explore collection
              </a>

              <a
                href="#story"
                className="text-sm underline underline-offset-4 transition-opacity hover:opacity-50"
              >
                Discover VÉRDE
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative mx-auto w-full max-w-lg animate-[fadeUp_1s_ease-out]">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[12rem_12rem_1.5rem_1.5rem] bg-[#352A40]">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
                alt="Elegant layered cake"
                className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-[#352A40]/0 transition duration-500 group-hover:bg-[#352A40]/10" />
            </div>

            {/* Lime label */}
            <div className="absolute -bottom-6 -left-6 rounded-full bg-[#A8B82A] px-7 py-7 font-serif text-xl text-[#352A40] shadow-lg transition-transform duration-500 hover:rotate-3 hover:scale-105">
              made
              <br />
              with curiosity
            </div>

            {/* Purple detail */}
            <div className="absolute -right-5 top-10 h-24 w-24 rounded-full border border-[#F5F0E8] bg-[#5A4768] p-2 transition-transform duration-500 hover:rotate-12">
              <div className="flex h-full items-center justify-center rounded-full border border-[#F5F0E8]/40 text-center text-[10px] uppercase tracking-widest text-[#F5F0E8]">
                VÉRDE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section
        id="story"
        className="bg-[#5A4768] px-6 py-28 text-[#F5F0E8] md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#F5F0E8]/60">
            A little about us
          </p>

          <h2 className="max-w-5xl font-serif text-5xl leading-tight md:text-7xl">
            Dessert doesn&apos;t have to
            <span className="italic"> behave.</span>
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <p className="max-w-lg text-lg leading-8 text-[#F5F0E8]/75">
              VÉRDE explores the space between familiar and unexpected.
              Classic techniques meet playful flavours, expressive colours
              and carefully considered textures.
            </p>

            <p className="max-w-lg text-lg leading-8 text-[#F5F0E8]/75">
              Every dessert is designed as a small experience — something
              beautiful enough to look at and memorable enough to come back
              for.
            </p>
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section
        id="collection"
        className="px-6 py-28 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#352A40]/50">
                Selected desserts
              </p>

              <h2 className="font-serif text-5xl md:text-7xl">
                The collection
              </h2>
            </div>

            <a
              href="/products"
              className="text-sm underline underline-offset-4 transition-opacity hover:opacity-50"
            >
              View all desserts →
            </a>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            <article className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#D9C7CF]">
                <img
                  src="https://images.unsplash.com/photo-1576618148400-c5e5d2e6f9a1?auto=format&fit=crop&w=800&q=85"
                  alt="Violet dessert"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <h3 className="font-serif text-2xl transition-opacity group-hover:opacity-60">
                    Violet Muse
                  </h3>

                  <p className="mt-1 text-sm text-[#352A40]/50">
                    Berry · Vanilla · Lime
                  </p>
                </div>

                <span className="text-sm text-[#352A40]/40">01</span>
              </div>
            </article>

            <article className="group cursor-pointer md:mt-20">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#A8B82A]">
                <img
                  src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=85"
                  alt="Golden pastry"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <h3 className="font-serif text-2xl transition-opacity group-hover:opacity-60">
                    Golden Hour
                  </h3>

                  <p className="mt-1 text-sm text-[#352A40]/50">
                    Caramel · Hazelnut · Sea Salt
                  </p>
                </div>

                <span className="text-sm text-[#352A40]/40">02</span>
              </div>
            </article>

            <article className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#5A4768]">
                <img
                  src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=85"
                  alt="Elegant dessert"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <h3 className="font-serif text-2xl transition-opacity group-hover:opacity-60">
                    Verde No. 03
                  </h3>

                  <p className="mt-1 text-sm text-[#352A40]/50">
                    Pistachio · Lemon · Cream
                  </p>
                </div>

                <span className="text-sm text-[#352A40]/40">03</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 pb-10 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 rounded-[2rem] bg-[#A8B82A] p-10 md:flex-row md:items-end md:p-16">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#352A40]/60">
              Your next sweet moment
            </p>

            <h2 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
              Let&apos;s make something
              <span className="italic"> delicious.</span>
            </h2>
          </div>

          <a
            href="#"
            className="rounded-full bg-[#352A40] px-8 py-4 text-sm text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Start an order →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 border-t border-[#352A40]/10 pt-8 text-sm md:flex-row">
          <p className="font-serif text-xl">VÉRDE</p>

          <p className="text-[#352A40]/50">
            © 2026 VÉRDE. A fictional concept project.
          </p>

          <p className="text-[#352A40]/50">
            Contemporary Dessert House
          </p>
        </div>
      </footer>
    </main>
  );
}