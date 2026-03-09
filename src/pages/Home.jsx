import HeroCarousel from "../components/sections/HeroCarousel";
import FeaturedTrainings from "../components/sections/FeaturedTrainings";
import { stats } from "../data/trainings";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <HeroCarousel />

      {/* Stats Strip */}
      <div className="bg-[#0B1E3D]">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {stats.map((s, i) => (
              <div key={i} className="py-5 px-6 text-center">
                <div className="text-amber-400 font-bold text-2xl md:text-3xl" style={{ fontFamily: "Georgia, serif" }}>
                  {s.num}
                </div>
                <div className="text-slate-400 text-xs font-medium mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Trainings */}
      <FeaturedTrainings />
    </main>
  );
}