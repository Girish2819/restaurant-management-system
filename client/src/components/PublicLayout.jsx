import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/", end: true },
  { label: "Menu", to: "/menu" },
  { label: "Our story", to: "/our-story" },
  { label: "Awards", to: "/awards" },
  { label: "Booking", to: "/booking" },
  { label: "Contact", to: "/contact" },
];

const PublicLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  const navClassName = ({ isActive }) =>
    `rounded-lg px-3 py-3 text-sm transition md:px-0 md:py-2 ${
      isHomePage
        ? isActive
          ? "font-semibold text-amber-300"
          : "text-white/85 hover:text-amber-300"
        : isActive
          ? "font-semibold text-amber-800"
          : "text-[#122126]/75 hover:text-amber-800"
    }`;

  return (
    <div className="min-h-screen bg-[#07191d] text-white">
      <div className="border-b border-white/10 bg-[#061317] px-4 py-2 text-center text-[10px] font-medium tracking-[0.12em] text-white/65 sm:text-xs">
        FAMILY DINING <span className="mx-2 text-amber-400">•</span> FRESHLY PREPARED <span className="mx-2 text-amber-400">•</span> MADE WITH CARE
      </div>

      <div className="relative">
        <header
          className={`z-20 ${
            isHomePage
              ? "absolute inset-x-0 top-0 border-b border-white/15 bg-[#07191d]/25 text-white backdrop-blur-sm"
              : "relative border-b border-black/10 bg-[#f6f4ee] text-[#122126] shadow-sm"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
            <Link to="/" className="flex items-center gap-3" aria-label="NEW HYDERABADI BIRYANI home">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-sm font-black text-[#102125] shadow-lg shadow-amber-500/20">HB</span>
              <span className="leading-tight">
                <span className="block text-sm font-bold tracking-wide sm:text-base">NEW HYDERABADI<br />BIRYANI</span>
              </span>
            </Link>

            <button
              type="button"
              className={`flex h-11 w-11 items-center justify-center rounded-full border text-xl md:hidden ${
                isHomePage ? "border-white/30" : "border-black/15"
              }`}
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? "×" : "☰"}
            </button>

            <nav
              className={`${mobileMenuOpen ? "absolute left-4 right-4 top-[calc(100%-4px)] flex" : "hidden"} flex-col gap-1 rounded-2xl border p-3 shadow-2xl md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
                isHomePage
                  ? "border-white/15 bg-[#07191d]/90"
                  : "border-black/10 bg-[#f6f4ee]"
              }`}
              aria-label="Main navigation"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={navClassName}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <Outlet />
      </div>

      <footer className="relative isolate bg-[#d5d3ce] px-5 pb-10 pt-16 text-[#171717] sm:px-8 lg:px-12">
        <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.12]" aria-hidden="true">
          <filter id="footer-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#footer-grain)" />
        </svg>
        <svg className="pointer-events-none absolute -top-16 left-0 z-10 h-16 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 52 C200 92 340 90 520 54 C700 18 850 14 1030 50 C1200 84 1300 82 1440 46 L1440 100 L0 100 Z" fill="#d5d3ce" />
        </svg>
        <div className="relative z-20 mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-xl font-semibold">NEW HYDERABADI BIRYANI</p>
            <p className="mt-1 text-xs text-[#171717]/60">Authentic Hyderabadi Biryani</p>
          </div>
          <div className="text-sm text-[#171717]/65">
            <p className="font-semibold text-[#171717]">Visit us</p>
            <p className="mt-1">Join us for a warm meal and a memorable experience.</p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold">
            <Link to="/contact" className="text-[#171717]/70 transition hover:text-amber-800">Contact us</Link>
          </div>
        </div>
        <p className="relative z-20 mx-auto mt-8 max-w-7xl border-t border-black/15 pt-5 text-xs text-[#171717]/50">© {new Date().getFullYear()} NEW HYDERABADI BIRYANI</p>
      </footer>
    </div>
  );
};

export default PublicLayout;