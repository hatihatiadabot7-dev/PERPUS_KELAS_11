import { useEffect, useState } from "react";
import { initialBooks } from "./data/booksData";
import BookCard from "./components/BookCard";

const CATEGORIES = [
  "Semua",
  "Umum",
  "Bisnis & Strategi",
  "Bahasa Arab",
  "Diniyyah",
  "Teknologi",
];

export default function App() {
  const [books, setBooks] = useState(() => {
    try {
      const saved = localStorage.getItem("perpus_books_v2");
      return saved ? JSON.parse(saved) : initialBooks;
    } catch {
      return initialBooks;
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [selectedBook, setSelectedBook] = useState(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [newCategory, setNewCategory] = useState("Umum");
  const [synopsis, setSynopsis] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("perpus_books_v2", JSON.stringify(books));
    } catch {}
  }, [books]);

  function handleToggleBorrow(id) {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, available: !b.available } : b))
    );
  }

  function handleAddBook(e) {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      category: newCategory,
      year: 2026,
      pages: 220,
      available: true,
      cover:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=400&q=80",
      synopsis:
        synopsis.trim() ||
        "Koleksi baru yang ditambahkan ke katalog perpustakaan.",
    };

    setBooks((prev) => [newBook, ...prev]);
    setTitle("");
    setAuthor("");
    setSynopsis("");
  }

  const filteredBooks = books.filter((b) => {
    const matchCategory = category === "Semua" || b.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      (b.category && b.category.toLowerCase().includes(q));
    return matchCategory && matchSearch;
  });

  const totalBooks = books.length;
  const borrowedCount = books.filter((b) => !b.available).length;
  const availableCount = totalBooks - borrowedCount;

  return (
    <div className="min-h-screen bg-[#0c0f14] text-slate-100 selection:bg-amber-400/20 selection:text-amber-200">
      <div className="mx-auto max-w-6xl px-5 py-10">
        {/* Header Editorial */}
        <header className="flex flex-col justify-between gap-6 border-b border-slate-800/90 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-400/90 uppercase">
              Private Reading Room &amp; Catalog
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Perpustakaan Digital
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Kurasi bacaan lintas disiplin — wawasan umum, strategi bisnis,
              bahasa, diniyyah, dan teknologi.
            </p>
          </div>

          {/* Ringkasan Statistik */}
          <div className="grid grid-cols-3 gap-3 sm:w-auto">
            <div className="rounded-xl border border-slate-800 bg-[#12161f] px-4 py-2.5">
              <div className="text-[11px] text-slate-400">Koleksi</div>
              <div className="mt-0.5 text-lg font-semibold text-white">
                {totalBooks}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#12161f] px-4 py-2.5">
              <div className="text-[11px] text-slate-400">Tersedia</div>
              <div className="mt-0.5 text-lg font-semibold text-emerald-400">
                {availableCount}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#12161f] px-4 py-2.5">
              <div className="text-[11px] text-slate-400">Dipinjam</div>
              <div className="mt-0.5 text-lg font-semibold text-amber-400">
                {borrowedCount}
              </div>
            </div>
          </div>
        </header>

        {/* Pencarian & Filter */}
        <section className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul, penulis, atau topik..."
            className="w-full rounded-xl border border-slate-800 bg-[#12161f] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-amber-400/70 lg:max-w-sm"
          />

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition ${
                    active
                      ? "bg-amber-400 text-slate-950 font-semibold"
                      : "border border-slate-800 bg-[#12161f] text-slate-300 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Daftar Buku */}
        <section className="mt-8">
          {filteredBooks.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#12161f] p-10 text-center">
              <p className="text-sm text-slate-400">
                Tidak ada buku yang cocok dengan pencarian atau filter ini.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onToggleBorrow={handleToggleBorrow}
                  onSelect={setSelectedBook}
                />
              ))}
            </div>
          )}
        </section>

        {/* Form Tambah Buku */}
        <section className="mt-14 rounded-2xl border border-slate-800/90 bg-[#12161f] p-6 md:p-7">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h2 className="font-serif text-xl font-semibold text-white">
              Tambah Koleksi Baru
            </h2>
            <span className="text-xs text-slate-500">
              Tersimpan otomatis di browser
            </span>
          </div>

          <form
            onSubmit={handleAddBook}
            className="mt-5 grid gap-4 md:grid-cols-3"
          >
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul buku *"
              className="rounded-xl border border-slate-800 bg-[#0c0f14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-amber-400/70"
            />
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Nama penulis *"
              className="rounded-xl border border-slate-800 bg-[#0c0f14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-amber-400/70"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="rounded-xl border border-slate-800 bg-[#0c0f14] px-4 py-2.5 text-sm text-slate-100 outline-none transition focus:border-amber-400/70"
            >
              {CATEGORIES.filter((c) => c !== "Semua").map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              placeholder="Ringkasan atau catatan bacaan (opsional)"
              className="rounded-xl border border-slate-800 bg-[#0c0f14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-amber-400/70 md:col-span-2"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              + Simpan ke Katalog
            </button>
          </form>
        </section>
      </div>

      {/* Modal Detail Buku */}
      {selectedBook && (
        <div
          onClick={() => setSelectedBook(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#12161f] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
                  {selectedBook.category}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                  {selectedBook.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {selectedBook.author} • {selectedBook.pages} halaman •{" "}
                  {selectedBook.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                className="cursor-pointer rounded-lg px-2.5 py-1 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedBook.synopsis}
            </p>

            <div className="mt-6 flex items-center justify-between gap-3 pt-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  selectedBook.available
                    ? "bg-emerald-500/10 text-emerald-300"
                    : "bg-amber-400/10 text-amber-300"
                }`}
              >
                {selectedBook.available ? "Tersedia untuk dipinjam" : "Sedang dipinjam"}
              </span>

              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                className="cursor-pointer rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-700"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}