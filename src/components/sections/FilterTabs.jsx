const tabs = [
  { key: "all", label: "Semua" },
  { key: "online", label: "Online" },
  { key: "offline", label: "Offline" },
  { key: "hybrid", label: "Hybrid" },
  { key: "asn", label: "Khusus ASN" },
  { key: "umum", label: "Umum" },
];

export default function FilterTabs({ active, onChange }) {
  return (
    <div className="flex gap-2 flex-wrap mb-8">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`px-4 py-2 rounded-full text-[13px] font-semibold border transition-all duration-200
            ${active === tab.key
              ? "bg-[#0B1E3D] border-[#0B1E3D] text-white"
              : "bg-white border-slate-200 text-slate-600 hover:border-[#1251A3] hover:text-[#1251A3]"
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}