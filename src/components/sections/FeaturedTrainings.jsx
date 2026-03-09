import { useState } from "react";
import { Link } from "react-router-dom";
import { trainings } from "../../data/trainings";
import { TrainingCard } from "../ui/Card";
import FilterTabs from "./FilterTabs";

export default function FeaturedTrainings() {
  const [filter, setFilter] = useState("all");

  const filtered = trainings
    .filter((t) => t.featured)
    .filter((t) => {
      if (filter === "all") return true;
      if (filter === "asn" || filter === "umum") return t.target === filter;
      return t.mode === filter;
    });

  return (
    <section className="bg-[#F8F9FC] py-20 px-5 lg:px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <p className="flex items-center gap-2 text-sky-500 text-xs font-bold tracking-[2px] uppercase mb-2">
              <span className="w-6 h-0.5 bg-sky-500 inline-block" />
              Pelatihan Pilihan
            </p>
            <h2 className="text-[#0B1E3D] font-bold leading-tight"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
              Pelatihan <em className="text-sky-500 not-italic">Favorit</em> Bulan Ini
            </h2>
            <p className="text-slate-500 text-[15px] mt-2 max-w-lg leading-relaxed">
              Program pelatihan terpopuler yang diminati peserta. Segera daftarkan diri sebelum kuota habis.
            </p>
          </div>
          <Link
            to="/pelatihan"
            className="text-[#1251A3] border-2 border-[#1251A3] text-sm font-semibold
              px-5 py-2.5 rounded-xl hover:bg-[#1251A3] hover:text-white transition-all duration-200"
          >
            Lihat Semua →
          </Link>
        </div>

        {/* Filter */}
        <FilterTabs active={filter} onChange={setFilter} />

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((t) => (
              <TrainingCard key={t.id} training={t} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-400">
            <div className="text-5xl mb-4">🔍</div>
            <p className="font-semibold">Tidak ada pelatihan untuk filter ini.</p>
          </div>
        )}
      </div>
    </section>
  );
}