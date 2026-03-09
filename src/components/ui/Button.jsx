export function Button({ children, variant = "primary", className = "", ...props }) {
  const base = "font-bold rounded-xl transition-all duration-200 cursor-pointer font-sans";

  const variants = {
    primary:
      "bg-[#0B1E3D] text-white px-6 py-3 hover:bg-[#1251A3] hover:-translate-y-0.5 hover:shadow-lg",
    gold:
      "bg-[#F5A623] text-[#0B1E3D] px-6 py-3 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,166,35,0.45)]",
    outline:
      "bg-transparent text-white border-2 border-white/40 px-6 py-3 hover:border-white hover:bg-white/10",
    ghost:
      "bg-transparent text-[#1251A3] border-2 border-[#1251A3] px-5 py-2 text-sm hover:bg-[#1251A3] hover:text-white",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}