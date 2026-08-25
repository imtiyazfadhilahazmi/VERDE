import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F0E8] px-6 text-[#352A40]">
      <div className="w-full max-w-3xl text-center">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[#352A40]/50">
          VÉRDE / 404
        </p>

        <h1 className="font-serif text-7xl leading-[0.85] tracking-tight sm:text-8xl md:text-[10rem]">
          Oh,
          <br />
          <span className="italic">crumbs.</span>
        </h1>

        <p className="mx-auto mt-8 max-w-md text-base leading-7 text-[#352A40]/60">
          This dessert doesn&apos;t seem to exist. Perhaps it&apos;s still
          being baked.
        </p>

        <Link
          href="/products"
          className="mt-10 inline-block rounded-full bg-[#352A40] px-8 py-4 text-sm text-[#F5F0E8] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          Back to collection →
        </Link>
      </div>
    </main>
  );
}