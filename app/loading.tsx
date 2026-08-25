export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F0E8] text-[#352A40]">
      <div className="flex flex-col items-center">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border border-[#352A40]/10 border-t-[#352A40]" />

          <span className="font-serif text-xl">
            V
          </span>
        </div>

        <p className="mt-8 font-serif text-2xl italic">
          Something sweet is coming...
        </p>

        <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-[#352A40]/40">
          VÉRDE
        </p>
      </div>
    </main>
  );
}