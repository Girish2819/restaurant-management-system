import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";

const foodCategories = [
  {
    id: "veg",
    name: "Veg",
    description: "Fresh vegetarian favourites",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "nonVeg",
    name: "Non-Veg",
    description: "Hearty meat dishes",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "biryani",
    name: "Biryani",
    description: "Fragrant, flavourful rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "starters",
    name: "Starters",
    description: "A delicious start",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "fastFood",
    name: "Fast Food",
    description: "Quick bites and comfort food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "rolls",
    name: "Rolls",
    description: "Rolled up and ready to go",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "other",
    name: "Drinks & Extras",
    description: "Refreshing drinks and add-ons",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
  },
];

const getFoodCategory = (item) => {
  const details = `${item.category || ""} ${item.name || ""}`.toLowerCase();

  if (details.includes("biryani")) return "biryani";
  if (details.includes("roll")) return "rolls";
  if (/non[-\s]?veg|chicken|mutton|keema|egg|fish/.test(details)) return "nonVeg";
  if (/starter|chilli|manchurian|lollipop|kebab|tikka|pakora|65/.test(details)) return "starters";
  if (/fast.?food|paratha|burger|pizza|sandwich|noodle|chow mein|fries/.test(details)) return "fastFood";
  if (/\bveg\b|vegetarian|paneer|mushroom|thali|aloo/.test(details)) return "veg";
  return "other";
};

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const PublicMenuPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    api
      .get("/menu")
      .then(({ data }) => setMenuItems(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const categoryCounts = useMemo(
    () => menuItems.reduce((counts, item) => {
      const category = getFoodCategory(item);
      counts[category] = (counts[category] || 0) + 1;
      return counts;
    }, {}),
    [menuItems]
  );
  const visibleItems = useMemo(
    () => activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => getFoodCategory(item) === activeCategory),
    [activeCategory, menuItems]
  );
  const selectedCategory = foodCategories.find((category) => category.id === activeCategory);

  return (
    <main className="min-h-[65vh] bg-[#f7f4ed] px-5 py-16 text-[#152327] sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-amber-700">From our kitchen</p>
        <h1 className="font-serif text-4xl font-semibold sm:text-5xl">Our menu</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">Explore the dishes we prepare with care. Our menu is updated by the restaurant team.</p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-semibold">Choose a category</h2>
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${activeCategory === "All" ? "border-[#142126] bg-[#142126] text-white" : "border-slate-300 text-slate-600 hover:border-amber-600 hover:text-amber-700"}`}
          >
            All dishes
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4" aria-label="Menu categories">
          {foodCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={activeCategory === category.id}
              className={`group overflow-hidden rounded-xl border bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${activeCategory === category.id ? "border-amber-500 ring-2 ring-amber-400" : "border-slate-200 hover:border-amber-300"}`}
            >
              <span className="relative block aspect-[3/2] overflow-hidden bg-slate-200">
                <img
                  src={category.image}
                  alt={`${category.name} food`}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-3 right-3 flex items-end justify-between gap-2 text-white">
                  <span className="font-serif text-lg font-semibold sm:text-xl">{category.name}</span>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold backdrop-blur">
                    {categoryCounts[category.id] || "Coming soon"}
                  </span>
                </span>
              </span>
              <span className="block px-4 py-3 text-xs leading-5 text-slate-500 sm:text-sm">{category.description}</span>
            </button>
          ))}
        </div>

        <div className="mt-12 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">{selectedCategory?.name || "Our selection"}</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">{selectedCategory ? `${selectedCategory.name} dishes` : "All dishes"}</h2>
          </div>
          {!loading && !error && <span className="text-xs text-slate-500">{visibleItems.length} {visibleItems.length === 1 ? "dish" : "dishes"}</span>}
        </div>

        {loading ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => <div key={index} className="h-64 animate-pulse rounded-xl bg-white" />)}
          </div>
        ) : error ? (
          <p className="mt-6 rounded-xl border border-amber-200 bg-white p-6 text-sm text-slate-600">Our menu is temporarily unavailable. Please visit us and we’ll be happy to help.</p>
        ) : visibleItems.length === 0 ? (
          <p className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">{selectedCategory ? `We’ll add ${selectedCategory.name.toLowerCase()} dishes to the menu soon. Please check back shortly.` : "Menu items will be added here soon. Please check back shortly."}</p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {visibleItems.map((item) => (
              <article key={item._id} className="group overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                  <img
                    src={foodCategories.find((category) => category.id === getFoodCategory(item))?.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">{item.category}</span>
                </div>
                <div className="flex min-h-24 flex-col justify-between gap-3 p-3 sm:p-4">
                  <h3 className="font-serif text-base font-semibold leading-snug text-[#142126] sm:text-lg">{item.name}</h3>
                  <p className="border-t border-slate-100 pt-2 text-sm font-bold text-amber-700">{formatPrice(item.price)}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default PublicMenuPage;