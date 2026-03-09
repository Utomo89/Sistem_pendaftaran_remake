import { useNavigate } from "react-router-dom";
import { MdLocationOn, MdCalendarToday, MdPerson } from "react-icons/md";
import { ModeBadge, StatusBadge, CategoryBadge } from "./Badge";
import { Button } from "./Button";
import dayjs from "dayjs";

export function TrainingCard({ training }) {
  const navigate = useNavigate();
  const { slug, category, title, mode, location, mentor, mentorInitial,
    quota, quotaLeft, regOpen, regClose, status} = training;

  const isClosed = status === "closed";
  const isAlmostFull = quotaLeft > 0 && quotaLeft <= 10;
  const quotaLabel =
    quotaLeft === 999
      ? "Kuota Terbuka"
      : isClosed
      ? "Kuota Habis"
      : isAlmostFull
      ? `⚡ Sisa ${quotaLeft} kursi`
      : `${quotaLeft} / ${quota} kursi`;

  return (
    <div
      onClick={() => navigate(`/pelatihan/${slug}`)}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100
        hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
    >
      {/* Image / Cover */}
      <div className="relative h-44 overflow-hidden">
        <img
  src={training.image}
  alt={training.title}
  className="w-full h-full object-cover"
/>
        <div className="absolute top-3 left-3">
          <ModeBadge mode={mode} />
        </div>
        <div className="absolute top-3 right-3">
          <span className="text-xs font-semibold bg-[#0B1E3D]/75 backdrop-blur-sm text-white px-2.5 py-1 rounded-md">
            {quotaLabel}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <CategoryBadge category={category} />
        <h3 className="text-[#0B1E3D] font-bold text-[15px] leading-snug line-clamp-2">{title}</h3>

        {/* Mentor */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#1251A3] to-[#2F8FE0]
            flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {mentorInitial}
          </div>
          <span className="text-[12.5px] text-slate-600 font-semibold">{mentor}</span>
        </div>

        {/* Meta */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-[12.5px] text-slate-500">
            <MdLocationOn className="text-sky-400 flex-shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[12.5px] text-slate-500">
            <MdCalendarToday className="text-sky-400 flex-shrink-0" />
            <span>Buka: {dayjs(regOpen).format("DD MMM YYYY")}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-3 border-t border-slate-100 pt-3 flex items-center justify-between">
        <div className="text-xs text-slate-400">
          Tutup: <span className="font-semibold text-[#0B1E3D]">{dayjs(regClose).format("DD MMM YYYY")}</span>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* CTA */}
      <div className="px-5 pb-4">
        <button
          onClick={(e) => { e.stopPropagation(); navigate(`/pelatihan/${slug}`); }}
          disabled={isClosed}
          className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200
            ${isClosed
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-[#0B1E3D] text-white hover:bg-[#1251A3]"
            }`}
        >
          {isClosed ? "Pendaftaran Ditutup" : "Lihat & Daftar →"}
        </button>
      </div>
    </div>
  );
}