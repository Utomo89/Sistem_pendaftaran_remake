import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { MdMenu, MdClose } from "react-icons/md";

const navLinks = [
  { label: "Beranda", to: "/" },
  { label: "Semua Pelatihan", to: "/pelatihan" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const prevLocationRef = useRef(location);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (prevLocationRef.current !== location) {
      setMenuOpen(false);
      prevLocationRef.current = location;
    }
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? "bg-[#0B1E3D]/98 backdrop-blur-md shadow-lg" : "bg-[#0B1E3D]"}`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="https://imgs.search.brave.com/F4iAU6ETTJf1KncxvmMy1z0fZNQ3oXkVepUGybRO9F8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9idWNr/ZXQuc2RtZGlnaXRh/bC5pZC9kdHMtc2lt/b25hcy9jb21wYW55/LWxvZ28vMzMwNTMx/OWMtYjQyMi00MTM2/LWE5MWQtNzY5NTA5/ZWVjN2RjLnBuZw"
            alt="BPSDMP Komdigi"
            className="w-9 h-9 object-contain"
          />
          <div className="leading-tight">
            <div className="text-white font-bold text-[15px]">
              BPSDMP Komdigi
            </div>
            <div className="text-slate-400 text-[10.5px] font-medium tracking-wide">
              Kementerian Komunikasi & Digital
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors duration-200
                ${
                  location.pathname === link.to
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            to="/pelatihan"
            className="bg-[#F5A623] text-[#0B1E3D] text-sm font-bold px-5 py-2.5 rounded-xl
              hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(245,166,35,0.4)]
              transition-all duration-200"
          >
            Daftar Sekarang
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-[#0B1E3D] border-t border-white/10 overflow-hidden transition-all duration-300
          ${menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-5 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium ${location.pathname === link.to ? "text-white" : "text-slate-400"}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/pelatihan"
            className="bg-[#F5A623] text-[#0B1E3D] text-sm font-bold px-5 py-2.5 rounded-xl text-center mt-1"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </nav>
  );
}
