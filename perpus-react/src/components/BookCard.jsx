export default function BookCard({ book, onToggleBorrow, onSelect }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#12161f] p-4 transition duration-200 hover:border-amber-400/50">
      <div>
        <div className="overflow-hidden rounded-xl bg-slate-900">
          <img
            src={book.cover}
            alt={book.title}
            onClick={() => onSelect(book)}
            className="h-44 w-full cursor-pointer object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <span className="rounded-md bg-slate-800/90 px-2.5 py-0.5 text-[11px] font-medium text-amber-300/90">
            {book.category}
          </span>
          <span
            className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
              book.available
                ? "bg-emerald-500/10 text-emerald-300"
                : "bg-amber-400/10 text-amber-300"
            }`}
          >
            {book.available ? "Tersedia" : "Dipinjam"}
          </span>
        </div>

        <h3
          onClick={() => onSelect(book)}
          className="mt-2.5 cursor-pointer font-serif text-base font-semibold leading-snug text-white transition group-hover:text-amber-300"
        >
          {book.title}
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          {book.author} • {book.year}
        </p>
      </div>

      <div className="mt-5 flex gap-2 border-t border-slate-800/70 pt-3.5">
        <button
          type="button"
          onClick={() => onSelect(book)}
          className="flex-1 cursor-pointer rounded-lg border border-slate-700/80 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-slate-800"
        >
          Detail
        </button>
        <button
          type="button"
          onClick={() => onToggleBorrow(book.id)}
          className={`flex-1 cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition ${
            book.available
              ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
              : "bg-slate-800 text-slate-200 hover:bg-slate-700"
          }`}
        >
          {book.available ? "Pinjam" : "Kembalikan"}
        </button>
      </div>
    </article>
  );
}