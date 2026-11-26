import { Link } from "react-router-dom";

const ContactPage = () => (
  <main className="mx-auto grid min-h-[65vh] max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 md:items-center lg:px-12">
    <div>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">We’d love to see you</p>
      <h1 className="max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">Come share a meal with us.</h1>
      <p className="mt-5 max-w-lg leading-7 text-white/60">Visit NEW HYDERABADI BIRYANI for authentic biryani and a warm welcome.</p>
      <Link to="/menu" className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 bg-amber-500 px-6 text-sm font-bold text-[#142126] transition hover:bg-amber-400">
        Browse the menu <span aria-hidden="true">↗</span>
      </Link>
    </div>
    <div className="rounded-2xl border border-white/10 bg-[#10262a] p-8 sm:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">Plan your visit</p>
      <h2 className="mt-4 font-serif text-2xl font-semibold">NEW HYDERABADI BIRYANI</h2>
      <p className="mt-1 text-sm text-white/60">Authentic Hyderabadi Biryani</p>
      <div className="my-6 h-px bg-white/10" />
      <p className="leading-7 text-white/65">Restaurant address, phone number, and opening hours have not been added yet. Please update these details with the restaurant’s current information.</p>
    </div>
  </main>
);

export default ContactPage;