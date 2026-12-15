import { Link } from "react-router-dom";

const heroPhotos = [
  { src: "/videos/pic%20101.png" },
  // { src: "/videos/pic%20107.png" },
  { src: "/videos/pic%20103.png" },
  { src: "/videos/pic%20104.png" },
  { src: "/videos/pic%20106.png" },
  { src: "/videos/pic%20109.png" },
];

const Welcome = () => (
  <main id="home" className="overflow-hidden">
    <section className="relative isolate overflow-hidden bg-[#07191d] px-5 sm:px-8 lg:px-12">
      <video
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        src="/videos/restaurant-bg.mp4"
        poster="/videos/pic%20101.png"
        autoPlay
        loop
        muted
        playsInline
        onLoadedMetadata={(event) => {
          event.currentTarget.playbackRate = 0.6;
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07191d]/85 via-[#07191d]/60 to-[#07191d]/25" />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-32px)] max-w-7xl items-center py-12 md:py-16">
        <div className="max-w-2xl py-8">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.32em] text-amber-300 sm:text-sm">
            <span className="h-px w-8 bg-amber-300" /> A taste to remember
          </p>
          <h1 className="hero-sketch-text font-serif text-[clamp(2.65rem,5vw,4.5rem)] font-semibold leading-[1.03] tracking-tight text-white">
            Delicious &amp;<br />
            <span className="whitespace-nowrap text-amber-300">Mouth-Watering</span><br />
            Taste.
          </h1>
          <p className="mt-6 max-w-lg text-base font-semibold leading-7 text-white/85 sm:text-lg">
            Best biryani in Bettiah — Swiggy.
          </p>
          <div className="mt-6 flex flex-wrap gap-3" aria-label="Food delivery ratings">
            {[
              {
                platform: "Swiggy",
                rating: "4.0",
                color: "#FC8019",
                path: "M12.034 24c-.376-.411-2.075-2.584-3.95-5.513-.547-.916-.901-1.63-.833-1.814.178-.48 3.355-.743 4.333-.308.298.132.29.307.29.409 0 .44-.022 1.619-.022 1.619a.441.441 0 1 0 .883-.002l-.005-2.939c0-.255-.278-.319-.331-.329-.511-.002-1.548-.006-2.661-.006-2.457 0-3.006.101-3.423-.172-.904-.591-2.383-4.577-2.417-6.819C3.849 4.964 5.723 2.225 8.362.868A8.13 8.13 0 0 1 12.026 0c4.177 0 7.617 3.153 8.075 7.209l.001.011c.084.981-5.321 1.189-6.39.904-.164-.044-.206-.212-.206-.284L13.5 4.996a.442.442 0 0 0-.884.002l.009 3.866a.33.33 0 0 0 .268.32l3.354-.001c1.79 0 2.542.207 3.042.588.333.254.461.739.349 1.37C18.633 16.755 12.273 23.71 12.034 24z",
              },
              {
                platform: "Zomato",
                rating: "3.9",
                color: "#E23744",
                path: "M19.615 9.45l-1.258.473-.167.71-.446.021-.115.978h.408l-.211 1.51c-.131.939.036 1.381.865 1.381.488 0 .91-.175 1.135-.297l.145-.9c-.167.083-.436.19-.618.19-.247 0-.276-.13-.225-.488l.189-1.396h.843c.03-.206.131-.877.16-1h-.865zm-3.779 1.002c-.115.002-.236.01-.361.026a3.592 3.592 0 0 0-1.347.432l.26.789c.269-.15.615-.28.978-.326.538-.066.757.1.79.375.014.109.004.199-.005.289l-.014.056a3.46 3.46 0 0 0-1.097-.036c-.518.063-.943.273-1.204.6a1.324 1.324 0 0 0-.225 1.034c.127.583.553.84 1.199.76.45-.055.812-.27 1.076-.63a2.665 2.665 0 0 1-.03.304 1.74 1.74 0 0 1-.072.29l1.244.001a3.657 3.657 0 0 1-.001-.365c.036-.459.118-1.143.247-2.051a2.397 2.397 0 0 0-.002-.59c-.08-.644-.628-.969-1.436-.958zm6.536.063c-1.194 0-2.107 1.067-2.107 2.342 0 .959.552 1.693 1.628 1.693 1.2 0 2.107-1.067 2.107-2.35 0-.95-.538-1.685-1.628-1.685zm-11.777.041c-.538 0-1.12.465-1.52 1.236.102-.504.08-1.076.051-1.198a8.964 8.964 0 0 1-1.287.122 6.9 6.9 0 0 1-.073 1.243l-.167 1.145c-.066.45-.138.969-.211 1.297h1.353c.007-.199.058-.511.094-.786l.116-.786c.095-.511.502-1.114.815-1.114.182 0 .175.176.124.504l-.131.885c-.066.45-.138.969-.211 1.297h1.367c.008-.199.051-.512.088-.786l.116-.786c.094-.512.502-1.114.814-1.114.182 0 .175.168.146.396l-.327 2.29H13l.438-2.609c.095-.649.044-1.236-.676-1.236-.523 0-1.09.443-1.49 1.182.087-.61.036-1.182-.677-1.182zm-4.88.008c-1.177 0-2.08 1.053-2.08 2.312 0 .946.546 1.67 1.608 1.67 1.185 0 2.08-1.052 2.08-2.319 0-.938-.531-1.663-1.607-1.663zm-5.126.091c-.05.39-.102.778-.175 1.13.328-.008.619-.016 1.411-.016l-1.81 1.96-.015.703c.444-.03.997-.039 1.63-.039.566 0 1.134.008 1.497.039.065-.458.13-.763.21-1.137-.275.015-.755.023-1.512.023l1.81-1.969.023-.694c-.437.023-.83.03-1.52.03-.749 0-.975-.007-1.549-.03zm4.988.927c.255 0 .408.228.408.701 0 .687-.276 1.251-.626 1.251-.261 0-.414-.236-.414-.702 0-.694.283-1.25.632-1.25zm16.629 0c.254 0 .407.228.407.701 0 .687-.276 1.251-.625 1.251-.262 0-.415-.236-.415-.702 0-.694.284-1.25.633-1.25zM15.51 12.64c.206-.003.403.024.55.058l-.013.118c-.075.44-.39.881-.848.938-.31.037-.578-.148-.608-.39a.538.538 0 0 1 .114-.41c.117-.159.336-.268.599-.3.069-.009.138-.013.206-.014Z",
              },
            ].map(({ platform, rating, color, path }) => (
              <div
                key={platform}
                aria-label={`${platform} rating ${rating} out of 5`}
                className="flex items-center gap-3 rounded-xl border border-black/10 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-sm"
              >
                <svg className="h-9 w-9 flex-none" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill={color} d={path} />
                </svg>
                <span>
                  <span className="block text-xs font-semibold text-[#292724]/65">{platform}</span>
                  <span className="mt-0.5 block text-sm font-extrabold text-[#171717]">{rating} <span className="text-amber-600">★</span></span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-5 text-sm text-white/85">
            <a
              href="https://www.google.com/maps/search/?api=1&query=NEW%20HYDERABADI%20BIRYANI%2C%20Bettiah%2C%20Bihar"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-amber-300"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>Bettiah, Bihar</span>
            </a>
            <span className="flex items-center" role="img" aria-label="Instagram">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </span>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/booking" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-amber-500 px-6 text-sm font-bold text-[#142126] transition hover:bg-amber-400">
              Book a table <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/menu" className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/60 px-6 text-sm font-semibold text-white transition hover:border-amber-300 hover:text-amber-300">
              Explore our menu <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/contact" className="text-sm font-semibold text-white/80 underline decoration-white/40 underline-offset-4 transition hover:text-amber-300">Visit us</Link>
          </div>
          <div className="mt-12 flex items-center gap-4 border-t border-white/20 pt-6 text-xs text-white/75 sm:text-sm" />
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
            <p className="text-xs font-black tracking-[0.2em]">NEW HYDERABADI BIRYANI</p>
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
            <p className="text-xs font-black tracking-[0.2em]">NEW HYDERABADI BIRYANI</p>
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
            <p className="text-xs font-black tracking-[0.2em]">NEW HYDERABADI BIRYANI</p>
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
            At NEW HYDERABADI BIRYANI, a meal is more than what is on the plate. It is a chance to gather, share stories, and feel at home. We bring people together with freshly prepared favourites and the warmth of family dining.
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

    <section className="relative isolate h-screen bg-[#07191d]">
      <svg className="pointer-events-none absolute left-0 top-0 z-20 h-20 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 46 C190 8 300 18 470 52 C650 88 790 84 960 48 C1140 10 1280 16 1440 48 L1440 0 L0 0 Z" fill="#ffffff" />
      </svg>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-photo-track flex h-full w-[600%]">
          {[...heroPhotos, heroPhotos[0]].map((photo, index) => (
            <img
              key={`${photo.src}-${index}`}
              src={photo.src}
              alt=""
              className="h-full w-1/6 flex-none object-cover"
              loading="eager"
            />
          ))}
        </div>
      </div>
      <div className="absolute inset-0 z-10 bg-[#07191d]/45" />
      <div className="sticky top-0 z-20 flex h-screen items-center justify-center overflow-hidden">
        <h2 className="px-5 text-center font-serif text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
          A delightful experience
        </h2>
      </div>
    </section>

    <section className="relative bg-white px-5 py-20 text-[#102125] sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative order-2 h-[340px] overflow-hidden rounded-[2rem] shadow-xl md:order-1 sm:h-[440px]">
          <img
            src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=85"
            alt="Friends sharing a meal around a restaurant table"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="order-1 md:order-2">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-700">Gather around</p>
          <h2 className="max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Good food is better shared</h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#102125]/70 sm:text-lg">
            Bring your favourite people and settle in for a freshly prepared meal. Whether it is a family dinner or a catch-up with friends, we have a place waiting for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-5">
            <Link to="/booking" className="inline-flex min-h-12 items-center justify-center rounded-sm bg-amber-500 px-6 text-sm font-bold text-[#142126] transition hover:bg-amber-400">
              Book a table
            </Link>
            <Link to="/menu" className="inline-flex min-h-12 items-center gap-3 text-sm font-bold text-[#102125] transition hover:text-amber-700">
              Explore our menu <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default Welcome;