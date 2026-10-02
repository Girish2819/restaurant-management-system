import { Link } from "react-router-dom";

const Welcome = () => (
  <main id="home" className="relative isolate mx-auto grid min-h-[calc(100vh-118px)] max-w-7xl items-center gap-8 px-5 pb-16 pt-8 sm:px-8 md:grid-cols-[0.92fr_1.08fr] md:pb-24 lg:px-12">
    <div className="pointer-events-none absolute -left-40 top-16 -z-10 h-96 w-96 rounded-full bg-teal-900/30 blur-3xl" />
    <div className="z-10 max-w-xl py-8 md:py-0">
      <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.32em] text-amber-400 sm:text-sm">
        <span className="h-px w-8 bg-amber-400" /> A taste to remember
      </p>
      <h1 className="font-serif text-[clamp(2.65rem,5vw,4.5rem)] font-semibold leading-[1.03] tracking-tight text-white">
        Delicious &amp;<br />
        <span className="whitespace-nowrap text-amber-400">Mouth-Watering</span><br />
        Taste.
      </h1>
      <p className="mt-6 max-w-lg text-base leading-7 text-white/65 sm:text-lg">
        Good food, warm company, and the comfort of home. Join us at NEW RK LINE for a meal made to bring everyone together.
      </p>
      <p className="mt-3 text-sm text-white/50">घर जैसा खाना, स्वाद ऐसा जो दिल को छू जाए।</p>
      <div className="mt-9 flex flex-wrap items-center gap-4">
        <Link to="/menu" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-amber-500 px-6 text-sm font-bold text-[#142126] transition hover:bg-amber-400">
          Explore our menu <span aria-hidden="true">↗</span>
        </Link>
        <Link to="/contact" className="inline-flex min-h-12 items-center justify-center border border-white/35 px-6 text-sm font-semibold text-white transition hover:border-amber-400 hover:text-amber-300">Visit us</Link>
      </div>
      <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:text-sm">
        <span className="text-amber-400" aria-hidden="true">✦</span>
        <span>Freshly prepared, served with a smile</span>
      </div>
    </div>

    <div className="relative mx-auto flex min-h-[360px] w-full max-w-[620px] items-center justify-center sm:min-h-[480px] md:min-h-[560px]">
      <div className="absolute h-[78%] w-[78%] rounded-full border border-white/15" />
      <div className="absolute h-[91%] w-[91%] rounded-full border border-dashed border-white/10" />
      <div className="absolute right-[8%] top-[13%] z-10 hidden h-14 w-14 items-center justify-center rounded-full border border-white/55 text-2xl text-white/80 md:flex" aria-hidden="true">↘</div>
      <div className="relative h-[290px] w-[290px] overflow-hidden rounded-full border-[7px] border-[#dfc7a0] shadow-[0_28px_90px_rgba(0,0,0,0.55)] sm:h-[430px] sm:w-[430px] md:h-[500px] md:w-[500px]">
        <img
          src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=85"
          alt="A freshly prepared Indian curry served with herbs and spices"
          className="h-full w-full object-cover"
          loading="eager"
        />
      </div>
      <div className="absolute right-0 top-[19%] z-10 flex h-20 w-20 rotate-6 flex-col items-center justify-center rounded-full bg-amber-500 text-center text-[9px] font-bold uppercase leading-tight tracking-wider text-[#122126] shadow-xl sm:right-[2%] sm:h-24 sm:w-24">
        Fresh<br />flavours<br /><span className="mt-1 text-base">✦</span>
      </div>
      <div className="absolute bottom-[9%] left-[2%] z-10 rounded-full border border-white/15 bg-[#0b2025]/85 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur sm:left-[1%] sm:px-5 sm:py-3 sm:text-sm">
        <span className="mr-2 text-amber-400">●</span> Made fresh every day
      </div>
    </div>
  </main>
);

export default Welcome;