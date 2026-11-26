import { useState } from "react";

const BookingPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="mx-auto grid min-h-[65vh] max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.85fr_1.15fr] lg:px-12">
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">Reserve a table</p>
        <h1 className="max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">Make your next meal memorable.</h1>
        <p className="mt-5 max-w-lg leading-7 text-white/60">
          Share your preferred date and party size. We look forward to welcoming you at NEW HYDERABADI BIRYANI.
        </p>
      </div>

      <form
        className="rounded-2xl border border-white/10 bg-[#10262a] p-6 sm:p-8"
        onSubmit={handleSubmit}
      >
        {submitted ? (
          <div className="flex min-h-80 flex-col items-center justify-center text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/10 text-2xl text-amber-400">✓</span>
            <h2 className="mt-5 font-serif text-3xl font-semibold">Booking request received</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/60">
              Thank you. The restaurant team will confirm your reservation.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold text-white/75">
                Name
                <input required name="name" type="text" className="mt-2 h-12 w-full rounded-lg border border-white/15 bg-[#07191d] px-4 text-white outline-none transition placeholder:text-white/30 focus:border-amber-400" placeholder="Your name" />
              </label>
              <label className="text-sm font-semibold text-white/75">
                Phone
                <input required name="phone" type="tel" className="mt-2 h-12 w-full rounded-lg border border-white/15 bg-[#07191d] px-4 text-white outline-none transition placeholder:text-white/30 focus:border-amber-400" placeholder="Your phone number" />
              </label>
              <label className="text-sm font-semibold text-white/75">
                Date
                <input required name="date" type="date" className="mt-2 h-12 w-full rounded-lg border border-white/15 bg-[#07191d] px-4 text-white outline-none transition focus:border-amber-400" />
              </label>
              <label className="text-sm font-semibold text-white/75">
                Time
                <input required name="time" type="time" className="mt-2 h-12 w-full rounded-lg border border-white/15 bg-[#07191d] px-4 text-white outline-none transition focus:border-amber-400" />
              </label>
              <label className="text-sm font-semibold text-white/75 sm:col-span-2">
                Party size
                <select required name="guests" defaultValue="" className="mt-2 h-12 w-full rounded-lg border border-white/15 bg-[#07191d] px-4 text-white outline-none transition focus:border-amber-400">
                  <option value="" disabled>Select number of guests</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                    <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>
                  ))}
                </select>
              </label>
            </div>
            <button type="submit" className="mt-6 min-h-12 w-full rounded-sm bg-amber-500 px-6 text-sm font-bold text-[#142126] transition hover:bg-amber-400">
              Request booking
            </button>
          </>
        )}
      </form>
    </main>
  );
};

export default BookingPage;
