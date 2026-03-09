import { Link } from "react-router-dom";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-[#0B1E3D] text-slate-400">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-[#1251A3]
                flex items-center justify-center text-white text-sm font-black">
                BK
              </div>
              <div className="text-white font-bold text-[15px] leading-tight">
                BPSDMP Komdigi Surabaya
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Balai Pelatihan dan Pengembangan SDM bidang Komunikasi dan Digital — Kementerian Komunikasi dan Digital RI.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Navigasi</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Beranda</Link></li>
              <li><Link to="/pelatihan" className="hover:text-white transition-colors">Semua Pelatihan</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Kontak</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li className="flex items-center gap-2">
                <MdEmail className="text-sky-400 flex-shrink-0" />
                bpsdmp@kominfo.go.id
              </li>
              <li className="flex items-center gap-2">
                <MdPhone className="text-sky-400 flex-shrink-0" />
                +62318011944
              </li>
              <li className="flex items-start gap-2">
                <MdLocationOn className="text-sky-400 flex-shrink-0 mt-0.5" />
                Jl. Raya Ketajen No.36, Ketajen, Gedangan, Sidoarjo
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-500">
          © 2025 BPSDMP Komdigi — Kementerian Komunikasi dan Digital Republik Indonesia. Hak Cipta Dilindungi.
        </div>
      </div>
    </footer>
  );
}