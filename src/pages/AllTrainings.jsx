import { useState } from "react";
import { trainings } from "../data/trainings";
import { TrainingCard } from "../components/ui/Card";
import FilterTabs from "../components/sections/FilterTabs";
import { MdSearch } from "react-icons/md";

export default function AllTrainings() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = trainings.filter((t) => {
    const matchFilter =
      filter === "all" ||
      t.mode === filter ||
      t.target === filter;

    const matchSearch =
      search.trim() === "" ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase()) ||
      t.mentor.toLowerCase().includes(search.toLowerCase());

    return matchFilter && matchSearch;
  });

  return (
    <main className="min-h-screen bg-[#F8F9FC] pt-16">
      {/* Page Header */}
      <div className="bg-[#0B1E3D] px-5 lg:px-[5%] py-14">
        <div className="max-w-7xl mx-auto">
          <p className="flex items-center gap-2 text-sky-400 text-xs font-bold tracking-[2px] uppercase mb-2">
            <span className="w-6 h-0.5 bg-sky-400 inline-block" />
            Katalog Pelatihan
          </p>
          <h1 className="text-white font-bold text-3xl md:text-4xl mb-3">
            Semua <em className="text-sky-400 not-italic">Pelatihan</em>
          </h1>
          <p className="text-slate-400 text-[15px] max-w-xl leading-relaxed">
            Temukan program pelatihan yang sesuai dengan kebutuhan dan jenjang karier Anda.
          </p>

          {/* Search */}
          <div className="relative mt-6 max-w-md">
            <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
            <input
              type="text"
              placeholder="Cari pelatihan, kategori, atau mentor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-400
                rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-sky-400
                focus:bg-white/15 transition-all duration-200"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-5 lg:px-[5%] py-12">
        <FilterTabs active={filter} onChange={setFilter} />

        {/* Result count */}
        <p className="text-sm text-slate-500 mb-6">
          Menampilkan <span className="font-semibold text-[#0B1E3D]">{filtered.length}</span> pelatihan
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((t) => (
              <TrainingCard key={t.id} training={t} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-slate-400">
            <div className="text-6xl mb-4">🔍</div>
            <p className="font-semibold text-lg mb-2">Pelatihan tidak ditemukan</p>
            <p className="text-sm">Coba ubah kata kunci atau filter pencarian Anda.</p>
          </div>
        )}
      </div>
    </main>
  );
}