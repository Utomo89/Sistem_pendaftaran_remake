const modeStyles = {
  online: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  offline: "bg-blue-50 text-blue-700 border border-blue-200",
  hybrid: "bg-amber-50 text-amber-700 border border-amber-200",
};

const modeLabels = {
  online: "🟢 Online",
  offline: "🔵 Offline",
  hybrid: "🟡 Hybrid",
};

const statusStyles = {
  open: "bg-emerald-50 text-emerald-700",
  soon: "bg-amber-50 text-amber-700",
  closed: "bg-red-50 text-red-500",
};

const statusLabels = {
  open: "Buka",
  soon: "Segera Buka",
  closed: "Ditutup",
};

export function ModeBadge({ mode }) {
  return (
    <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${modeStyles[mode]}`}>
      {modeLabels[mode]}
    </span>
  );
}

export function StatusBadge({ status }) {
  return (
    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusStyles[status]}`}>
      {statusLabels[status]}
    </span>
  );
}

export function CategoryBadge({ category }) {
  return (
    <span className="text-xs font-bold tracking-wider uppercase text-sky-500">
      {category}
    </span>
  );
}