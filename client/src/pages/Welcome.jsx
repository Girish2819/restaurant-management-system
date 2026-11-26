import { Link } from "react-router-dom";

const heroPhotos = [
  {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=85",
    alt: "A freshly prepared Indian curry served with herbs and spices",
  },
  {
    src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=85",
    alt: "A colourful fresh salad served in a bowl",
  },
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85",
    alt: "A fresh meal with vegetables and greens",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85",
    alt: "A beautifully prepared meal served at the table",
  },
  {
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85",
    alt: "A fresh salad prepared with colourful ingredients",
  },
];

const Welcome = () => (
  <main id="home" className="overflow-hidden">
    <section className="relative isolate mx-auto grid min-h-[calc(100vh-118px)] max-w-7xl items-center gap-8 px-5 pb-16 pt-8 sm:px-8 md:grid-cols-[0.92fr_1.08fr] md:pb-24 lg:px-12">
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
        <div
          className="relative h-[290px] w-[290px] overflow-hidden rounded-full border-[7px] border-[#dfc7a0] shadow-[0_28px_90px_rgba(0,0,0,0.55)] sm:h-[430px] sm:w-[430px] md:h-[500px] md:w-[500px]"
          role="region"
          aria-label="Featured food photos"
          aria-roledescription="carousel"
        >
          <div className="hero-photo-track flex h-full w-[600%]">
            {[...heroPhotos, heroPhotos[0]].map((photo, index) => (
              <img
                key={`${photo.src}-${index}`}
                src={photo.src}
                alt={photo.alt}
                className="h-full w-1/6 flex-none object-cover"
                loading={index === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
        </div>
        <div className="absolute right-0 top-[19%] z-10 flex h-20 w-20 rotate-6 flex-col items-center justify-center rounded-full bg-amber-500 text-center text-[9px] font-bold uppercase leading-tight tracking-wider text-[#122126] shadow-xl sm:right-[2%] sm:h-24 sm:w-24">
          Fresh<br />flavours<br /><span className="mt-1 text-base">✦</span>
        </div>
        <div className="absolute bottom-[9%] left-[2%] z-10 rounded-full border border-white/15 bg-[#0b2025]/85 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur sm:left-[1%] sm:px-5 sm:py-3 sm:text-sm">
          <span className="mr-2 text-amber-400">●</span> Made fresh every day
        </div>
      </div>
    </section>

    <section className="relative bg-[#e5e7eb] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12">
      <svg className="absolute -top-24 left-0 h-24 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 42 C180 78 300 88 480 55 C660 22 770 26 940 57 C1130 92 1260 22 1440 46 L1440 100 L0 100 Z" fill="#e5e7eb" />
      </svg>
      <div className="mx-auto grid max-w-7xl items-end gap-6 sm:grid-cols-3 sm:gap-5">
        <Link to="/menu" className="group relative isolate flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/25 p-6 text-white shadow-2xl transition duration-300 hover:-translate-y-3 sm:min-h-[440px] sm:-rotate-2 sm:p-8">
          <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />
          <div className="flex items-start justify-between">
            <p className="text-xs font-black tracking-[0.2em]">NEW RK</p>
            <span className="text-3xl text-amber-300" aria-hidden="true">♠</span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">01</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Check out menu</h2>
            <p className="mt-3 text-sm text-white/80">Explore our fresh favourites →</p>
          </div>
        </Link>

        <Link to="/our-story" className="group relative isolate flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/25 p-6 text-white shadow-2xl transition duration-300 hover:-translate-y-3 sm:min-h-[480px] sm:p-8">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />
          <div className="flex items-start justify-between">
            <p className="text-xs font-black tracking-[0.2em]">NEW RK</p>
            <span className="text-3xl text-amber-300" aria-hidden="true">♥</span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">02</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Learn about us</h2>
            <p className="mt-3 text-sm text-white/80">Discover our story and spirit →</p>
          </div>
        </Link>

        <Link to="/awards" className="group relative isolate flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/25 p-6 text-white shadow-2xl transition duration-300 hover:-translate-y-3 sm:min-h-[440px] sm:rotate-2 sm:p-8">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />
          <div className="flex items-start justify-between">
            <p className="text-xs font-black tracking-[0.2em]">NEW RK</p>
            <span className="text-3xl text-amber-300" aria-hidden="true">♦</span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">03</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Awards</h2>
            <p className="mt-3 text-sm text-white/80">Our recognition and achievements →</p>
          </div>
        </Link>
      </div>
    </section>

    <section className="relative bg-white px-5 py-20 text-[#102125] sm:px-8 sm:py-28 lg:px-12">
      <svg className="absolute -top-20 left-0 h-20 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 46 C190 8 300 18 470 52 C650 88 790 84 960 48 C1140 10 1280 16 1440 48 L1440 100 L0 100 Z" fill="#ffffff" />
      </svg>
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-700">Our story</p>
          <h2 className="max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Beyond serving food</h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#102125]/70 sm:text-lg">
            At NEW RK LINE, a meal is more than what is on the plate. It is a chance to gather, share stories, and feel at home. We bring people together with freshly prepared favourites and the warmth of family dining.
          </p>
          <Link to="/our-story" className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#102125] transition hover:text-amber-700">
            Learn about us <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="relative h-[340px] overflow-hidden rounded-[2rem] shadow-xl sm:h-[440px]">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85"
            alt="A warm restaurant dining room ready to welcome guests"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <section className="relative isolate h-[150vh] bg-[#07191d]">
      <svg className="pointer-events-none absolute left-0 top-0 z-20 h-20 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 46 C190 8 300 18 470 52 C650 88 790 84 960 48 C1140 10 1280 16 1440 48 L1440 0 L0 0 Z" fill="#ffffff" />
      </svg>
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src="/videos/restaurant-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-label="A view inside NEW RK LINE restaurant"
        />
        <div className="absolute inset-0 -z-10 bg-[#07191d]/55" />
        <h2 className="px-5 text-center font-serif text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
          A delightful experience
        </h2>
      </div>
    </section>
  </main>
);

export default Welcome;