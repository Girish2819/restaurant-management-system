import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/", end: true },
  { label: "Menu", to: "/menu" },
  { label: "Our story", to: "/our-story" },
  { label: "Contact", to: "/contact" },
];

const PublicLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  const navClassName = ({ isActive }) =>
    `rounded-lg px-3 py-3 text-sm transition md:px-0 md:py-2 ${
      isActive ? "font-semibold text-amber-400" : "text-white/80 hover:text-amber-400"
    }`;

  return (
    <div className="min-h-screen bg-[#07191d] text-white">
      <div className="border-b border-white/10 bg-[#061317] px-4 py-2 text-center text-[10px] font-medium tracking-[0.12em] text-white/65 sm:text-xs">
        FAMILY DINING <span className="mx-2 text-amber-400">•</span> FRESHLY PREPARED <span className="mx-2 text-amber-400">•</span> MADE WITH CARE
      </div>

      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link to="/" className="flex items-center gap-3" aria-label="RK Line Hotel home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-sm font-black text-[#102125] shadow-lg shadow-amber-500/20">RK</span>
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-wide sm:text-lg">NEW RK LINE</span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55 sm:text-[10px]">Hotel & Family Restaurant</span>
          </span>
        </Link>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-xl md:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? "×" : "☰"}
        </button>

        <nav
          className={`${mobileMenuOpen ? "absolute left-4 right-4 top-[calc(100%-4px)] flex" : "hidden"} flex-col gap-1 rounded-2xl border border-white/10 bg-[#0b2025] p-3 shadow-2xl md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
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
          <Link to="/auth/login" onClick={() => setMobileMenuOpen(false)} className="mt-1 rounded-lg border border-amber-400/70 px-4 py-3 text-center text-sm font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-[#102125] md:mt-0 md:py-2">
            Staff sign in
          </Link>
        </nav>
      </header>

      <Outlet />

      <footer className="border-t border-white/10 bg-[#061317] px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-xl font-semibold">NEW RK LINE</p>
            <p className="mt-1 text-xs text-white/50">Hotel & Family Restaurant</p>
          </div>
          <div className="text-sm text-white/60">
            <p className="font-semibold text-white">Come visit us</p>
            <p className="mt-1">Find visit information on our contact page.</p>
          </div>
          <Link to="/auth/login" className="text-xs font-semibold text-white/45 transition hover:text-amber-300">Staff sign in</Link>
        </div>
        <p className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-xs text-white/35">© {new Date().getFullYear()} NEW RK LINE Hotel & Family Restaurant</p>
      </footer>
    </div>
  );
};

export default PublicLayout;