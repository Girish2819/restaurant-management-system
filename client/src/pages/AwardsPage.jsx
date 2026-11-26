const AwardsPage = () => (
  <main className="mx-auto grid min-h-[65vh] max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 md:items-center lg:px-12">
    <div>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">Awards & recognition</p>
      <h1 className="max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">Celebrating the moments that made us proud.</h1>
      <p className="mt-5 max-w-lg leading-7 text-white/60">
        Our greatest reward is the trust and warmth of every guest who visits NEW HYDERABADI BIRYANI.
      </p>
    </div>
    <div className="rounded-2xl border border-white/10 bg-[#10262a] p-8 sm:p-10">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/10 text-3xl" aria-hidden="true">
        ✦
      </div>
      <h2 className="mt-6 font-serif text-2xl font-semibold">Recognition</h2>
      <p className="mt-3 leading-7 text-white/65">
        Awards and certificates can be added here as they become available.
      </p>
    </div>
  </main>
);

export default AwardsPage;
