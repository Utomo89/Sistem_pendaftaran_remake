import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { trainings } from "../data/trainings";
import { ModeBadge, StatusBadge } from "../components/ui/Badge";
import {
    MdLocationOn, MdCalendarToday, MdPerson, MdGroup,
    MdVerified, MdArrowBack, MdClose, MdCheckCircle,
    MdTimer, MdSchool
} from "react-icons/md";
import dayjs from "dayjs";

// ── Registration Modal ──────────────────────────────────────────────
function RegistrationModal({ training, onClose }) {
    const [form, setForm] = useState({
        nama: "", nik: "", email: "", hp: "", instansi: "", statusPendaftar: "", motivasi: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [regNumber] = useState(() => `BPSDMP-${Date.now().toString().slice(-8)}`);

    const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = () => {
        const { nama, nik, email, hp, statusPendaftar } = form;
        if (!nama || !nik || !email || !hp || !statusPendaftar) {
            alert("Mohon lengkapi semua field yang wajib diisi (*).");
            return;
        }
        if (nik.length !== 16 || isNaN(nik)) {
            alert("NIK harus 16 digit angka.");
            return;
        }
        setSubmitted(true);
    };

    return (
        <div
            className="fixed inset-0 z-50 bg-[#0B1E3D]/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="p-7">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-[#0B1E3D] font-bold text-xl">
                            {submitted ? "Pendaftaran Diterima" : "Formulir Pendaftaran"}
                        </h2>
                        <button
                            onClick={onClose}
                            className="w-9 h-9 rounded-full border border-slate-200 text-slate-400
                flex items-center justify-center hover:bg-slate-100 transition-colors"
                        >
                            <MdClose size={18} />
                        </button>
                    </div>

                    {submitted ? (
                        // ── Success State
                        <div className="text-center py-4">
                            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-400
                flex items-center justify-center text-3xl mx-auto mb-4">
                                ✅
                            </div>
                            <h3 className="text-[#0B1E3D] font-bold text-lg mb-2">Pendaftaran Berhasil!</h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-3">
                                Terima kasih, <strong>{form.nama}</strong>! Pendaftaran untuk{" "}
                                <strong>{training.title}</strong> telah kami terima.
                            </p>
                            <p className="text-slate-500 text-sm mb-1">
                                Konfirmasi dikirim ke <strong>{form.email}</strong> dalam 1×24 jam kerja.
                            </p>
                            <p className="text-xs text-slate-400 mt-3">
                                No. Registrasi: <strong className="text-[#0B1E3D]">{regNumber}</strong>
                            </p>
                            <button
                                onClick={onClose}
                                className="mt-6 w-full bg-[#0B1E3D] text-white font-bold py-3 rounded-xl
                  hover:bg-[#1251A3] transition-colors"
                            >
                                Kembali
                            </button>
                        </div>
                    ) : (
                        // ── Form
                        <>
                            {/* Training info box */}
                            <div className="bg-slate-50 rounded-xl p-4 mb-6 flex gap-3">
                                <img
                                    src={training.image}
                                    alt={training.title}
                                    className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                                />
                                <div>
                                    <p className="font-bold text-[#0B1E3D] text-sm">{training.title}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        📍 {training.location} &nbsp;•&nbsp; 👤 {training.mentor}
                                    </p>
                                </div>
                            </div>

                            {/* Fields */}
                            <div className="flex flex-col gap-4">
                                <div className="grid grid-cols-2 gap-3">
                                    <Field label="Nama Lengkap *" name="nama" placeholder="Sesuai KTP" value={form.nama} onChange={handle} />
                                    <Field label="NIK *" name="nik" placeholder="16 digit" maxLength={16} value={form.nik} onChange={handle} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <Field label="Email *" name="email" type="email" placeholder="email@domain.com" value={form.email} onChange={handle} />
                                    <Field label="No. HP / WA *" name="hp" type="tel" placeholder="08xxxxxxxxxx" value={form.hp} onChange={handle} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <Field label="Instansi / Perusahaan" name="instansi" placeholder="Opsional" value={form.instansi} onChange={handle} />
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 mb-1.5">Status *</label>
                                        <select
                                            name="statusPendaftar"
                                            value={form.statusPendaftar}
                                            onChange={handle}
                                            className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm
                        text-[#0B1E3D] focus:outline-none focus:border-[#1251A3] transition-colors"
                                        >
                                            <option value="">-- Pilih --</option>
                                            <option>ASN / PNS</option>
                                            <option>Pegawai BUMN</option>
                                            <option>Karyawan Swasta</option>
                                            <option>Wirausaha / UMKM</option>
                                            <option>Mahasiswa</option>
                                            <option>Umum / Lainnya</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Motivasi Mengikuti Pelatihan</label>
                                    <textarea
                                        name="motivasi"
                                        value={form.motivasi}
                                        onChange={handle}
                                        rows={3}
                                        placeholder="Ceritakan singkat mengapa Anda tertarik..."
                                        className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm
                      text-[#0B1E3D] focus:outline-none focus:border-[#1251A3] transition-colors resize-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Unggah KTP (JPG/PDF, maks. 2MB)</label>
                                    <input
                                        type="file"
                                        accept=".jpg,.jpeg,.pdf"
                                        className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-500
                      file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0
                      file:bg-[#0B1E3D] file:text-white file:text-xs file:font-semibold"
                                    />
                                    <p className="text-xs text-slate-400 mt-1">* Hanya untuk verifikasi identitas peserta.</p>
                                </div>
                            </div>

                            <button
                                onClick={submit}
                                className="mt-6 w-full bg-[#0B1E3D] text-white font-bold py-3.5 rounded-xl
                  hover:bg-[#1251A3] transition-colors text-[15px]"
                            >
                                Kirim Pendaftaran →
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

function Field({ label, name, type = "text", placeholder, value, onChange, maxLength }) {
    return (
        <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                maxLength={maxLength}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm
          text-[#0B1E3D] focus:outline-none focus:border-[#1251A3] transition-colors"
            />
        </div>
    );
}

// ── Detail Page ─────────────────────────────────────────────────────
export default function TrainingDetail() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [modalOpen, setModalOpen] = useState(false);

    const training = trainings.find((t) => t.slug === slug);

    if (!training) {
        return (
            <main className="min-h-screen bg-[#F8F9FC] pt-16 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">😕</div>
                    <h1 className="text-2xl font-bold text-[#0B1E3D] mb-2">Pelatihan tidak ditemukan</h1>
                    <Link to="/pelatihan" className="text-sky-500 font-semibold hover:underline">
                        ← Kembali ke katalog
                    </Link>
                </div>
            </main>
        );
    }

    const isClosed = training.status === "closed";

    return (
        <main className="min-h-screen bg-[#F8F9FC] pt-16">
            {/* Hero */}
            <div className={`bg-gradient-to-br ${training.bg} px-5 lg:px-[5%] py-14`}>
                <div className="max-w-7xl mx-auto">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-white/70 text-sm font-medium mb-6
              hover:text-white transition-colors"
                    >
                        <MdArrowBack /> Kembali
                    </button>

                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-4 flex-wrap">
                                <ModeBadge mode={training.mode} />
                                <StatusBadge status={training.status} />
                                <span className="text-xs font-bold tracking-wider uppercase text-white/60">
                                    {training.category}
                                </span>
                            </div>
                            <h1 className="text-white font-bold text-2xl md:text-3xl lg:text-4xl leading-tight mb-4">
                                {training.title}
                            </h1>
                            <p className="text-white/75 text-[15px] leading-relaxed max-w-xl">
                                {training.description}
                            </p>

                            {/* Mentor */}
                            <div className="flex items-center gap-3 mt-6">
                                <div className="w-11 h-11 rounded-full bg-white/20 border-2 border-white/30
                  flex items-center justify-center text-white font-bold text-sm">
                                    {training.mentorInitial}
                                </div>
                                <div>
                                    <p className="text-white font-semibold text-sm">{training.mentor}</p>
                                    <p className="text-white/60 text-xs">{training.mentorTitle}</p>
                                </div>
                            </div>
                        </div>

                        {/* Info Card */}
                        <div className="w-full lg:w-80 bg-white rounded-2xl p-6 shadow-xl flex-shrink-0">
                            <img
                                src={training.image}
                                alt={training.title}
                                className="w-full h-36 object-cover rounded-xl mb-4"
                            />
                            <div className="flex flex-col gap-3 mb-5">
                                <InfoRow icon={<MdLocationOn />} label="Lokasi" value={training.location} />
                                <InfoRow icon={<MdCalendarToday />} label="Pendaftaran" value={`${dayjs(training.regOpen).format("DD MMM")} – ${dayjs(training.regClose).format("DD MMM YYYY")}`} />
                                <InfoRow icon={<MdTimer />} label="Pelaksanaan" value={`${dayjs(training.startDate).format("DD MMM")} – ${dayjs(training.endDate).format("DD MMM YYYY")}`} />
                                <InfoRow icon={<MdSchool />} label="Durasi" value={training.duration} />
                                <InfoRow icon={<MdGroup />} label="Kuota" value={`${training.quotaLeft === 999 ? "Terbuka" : `${training.quotaLeft} / ${training.quota} kursi`}`} />
                                <InfoRow icon={<MdVerified />} label="Biaya" value={training.price} highlight />
                            </div>

                            <button
                                onClick={() => !isClosed && setModalOpen(true)}
                                disabled={isClosed}
                                className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-200
                  ${isClosed
                                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                                        : "bg-[#0B1E3D] text-white hover:bg-[#1251A3] hover:-translate-y-0.5 hover:shadow-lg"
                                    }`}
                            >
                                {isClosed ? "Pendaftaran Ditutup" : "Daftar Sekarang →"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detail Content */}
            <div className="max-w-7xl mx-auto px-5 lg:px-[5%] py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left */}
                    <div className="lg:col-span-2 flex flex-col gap-8">
                        {/* Syllabus */}
                        <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                            <h2 className="text-[#0B1E3D] font-bold text-lg mb-5">Materi / Silabus</h2>
                            <ul className="flex flex-col gap-3">
                                {training.syllabus.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="w-6 h-6 rounded-full bg-sky-50 text-sky-500 text-xs font-bold
                      flex items-center justify-center flex-shrink-0 mt-0.5">
                                            {i + 1}
                                        </span>
                                        <span className="text-slate-600 text-[14.5px] leading-snug">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Requirements */}
                        <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                            <h2 className="text-[#0B1E3D] font-bold text-lg mb-5">Persyaratan Peserta</h2>
                            <ul className="flex flex-col gap-3">
                                {training.requirements.map((req, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <MdCheckCircle className="text-emerald-500 flex-shrink-0 mt-0.5" size={18} />
                                        <span className="text-slate-600 text-[14.5px]">{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right: Level & Certificate */}
                    <div className="flex flex-col gap-6">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                            <h3 className="text-[#0B1E3D] font-bold mb-4 text-sm">Informasi Tambahan</h3>
                            <div className="flex flex-col gap-3">
                                <InfoRow icon={<MdSchool />} label="Level" value={training.level} />
                                <InfoRow icon={<MdPerson />} label="Target" value={training.target === "asn" ? "ASN / PNS" : "Masyarakat Umum"} />
                                <InfoRow
                                    icon={<MdVerified />}
                                    label="Sertifikat"
                                    value={training.certificate ? "Ya, tersedia" : "Tidak ada"}
                                    highlight={training.certificate}
                                />
                            </div>
                        </div>

                        {/* CTA sticky-ish for mobile */}
                        {!isClosed && (
                            <div className="bg-[#0B1E3D] rounded-2xl p-6 text-white">
                                <p className="font-bold text-lg mb-1">Tertarik?</p>
                                <p className="text-white/60 text-sm mb-4 leading-relaxed">
                                    Daftarkan diri Anda sekarang sebelum kuota habis.
                                </p>
                                <button
                                    onClick={() => setModalOpen(true)}
                                    className="w-full bg-amber-400 text-[#0B1E3D] font-bold py-3 rounded-xl
                    hover:shadow-[0_6px_18px_rgba(245,166,35,0.45)] hover:-translate-y-0.5
                    transition-all duration-200 text-sm"
                                >
                                    Daftar Sekarang →
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {modalOpen && (
                <RegistrationModal training={training} onClose={() => setModalOpen(false)} />
            )}
        </main>
    );
}

function InfoRow({ icon, label, value, highlight }) {
    return (
        <div className="flex items-start gap-2.5">
            <span className="text-sky-400 flex-shrink-0 mt-0.5">{icon}</span>
            <div>
                <p className="text-[11px] text-slate-400 font-medium">{label}</p>
                <p className={`text-sm font-semibold ${highlight ? "text-emerald-600" : "text-[#0B1E3D]"}`}>
                    {value}
                </p>
            </div>
        </div>
    );
}