import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import { carouselSlides } from "../../data/trainings";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const navigate = useNavigate();
  const total = carouselSlides.length;

  const goTo = useCallback(
    (index) => {
      if (animating) return;
      setAnimating(true);
      setCurrent((index + total) % total);
      setTimeout(() => setAnimating(false), 600);
    },
    [animating, total]
  );

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 5000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  return (
    <div className="relative overflow-hidden h-[calc(100vh-64px)] min-h-[540px] max-h-[760px] mt-16">
      {/* Slides */}
      {carouselSlides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700
            ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          {/* Background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.bg}`} />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E3D]/90 via-[#0B1E3D]/50 to-transparent" />

          {/* Decorative circle */}
          <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[500px] h-[500px]
            rounded-full border-[60px] border-white/5 hidden lg:block" />
          <div className="absolute right-[120px] top-[15%] w-[260px] h-[260px]
            rounded-full border-[36px] border-white/[0.04] hidden lg:block" />

          {/* Content */}
          <div
            className={`relative z-10 h-full flex items-center px-8 lg:px-[8%]
              transition-all duration-700
              ${i === current ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <div className="max-w-2xl">
              {/* Tag */}
              <div className="inline-flex items-center gap-2 bg-amber-400/15 border border-amber-400/40
                text-amber-400 rounded-full px-4 py-1.5 text-xs font-bold tracking-wide mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                {slide.tag}
              </div>

              {/* Title */}
              <h1 className="text-white font-bold leading-tight mb-4"
                style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}>
                {slide.title.split(slide.titleAccent).map((part, idx, arr) => (
                  <span key={idx}>
                    {part}
                    {idx < arr.length - 1 && (
                      <em className="text-sky-400 not-italic">{slide.titleAccent}</em>
                    )}
                  </span>
                ))}
              </h1>

              {/* Description */}
              <p className="text-white/75 text-[15px] leading-relaxed mb-8 max-w-[480px]">
                {slide.description}
              </p>

              {/* Actions */}
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => navigate("/pelatihan")}
                  className="bg-amber-400 text-[#0B1E3D] font-bold px-7 py-3 rounded-xl
                    hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,166,35,0.45)]
                    transition-all duration-200 text-sm"
                >
                  {slide.cta}
                </button>
                <button
                  onClick={() => navigate("/pelatihan")}
                  className="bg-transparent text-white border-[1.5px] border-white/40 font-semibold
                    px-6 py-3 rounded-xl hover:border-white hover:bg-white/10
                    transition-all duration-200 text-sm"
                >
                  Pelajari Program
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next */}
      <button
        onClick={() => goTo(current - 1)}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full
          bg-white/10 backdrop-blur-sm border border-white/20 text-white
          flex items-center justify-center hover:bg-white/25 transition-all duration-200"
      >
        <MdArrowBack size={18} />
      </button>
      <button
        onClick={() => goTo(current + 1)}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full
          bg-white/10 backdrop-blur-sm border border-white/20 text-white
          flex items-center justify-center hover:bg-white/25 transition-all duration-200"
      >
        <MdArrowForward size={18} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {carouselSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-300
              ${i === current ? "w-7 bg-amber-400" : "w-2 bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
}