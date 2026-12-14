import { ArrowLeft, ArrowRight, BookOpen, Grid2X2, LayoutDashboard, Palette, Scale, ShieldCheck, Swords } from "lucide-react";
import { useI18n } from "../lib/i18n";
import { AUTH_ENABLED } from "../lib/features";
import { Modal } from "./Common";
import Title from "./Title";

const features = [
  ["Analisis permainan", "Ulas permainan lengkap, jelajahi variasi, dan simpan catatan untuk setiap posisi."],
  ["Lawan bot", "Bermain melawan bot dengan pilihan kontrol waktu dan mode bantuan."],
  ["Opening explorer", "Pelajari line opening, berlatih dari ingatan, dan uji kembali line yang sudah dikuasai."],
  ["Puzzle", "Selesaikan puzzle Lichess dan pantau waktu, streak, serta riwayat latihan."],
  ["Akademi catur", "Pelajari gerak buah, aturan catur, taktik, strategi, dan endgame melalui pelajaran interaktif."],
  ["Koleksi permainan", "Simpan permainan, tandai favorit, dan salin PGN atau FEN."],
] as const;

const sources = [
  { name: "Stockfish.js", href: "https://github.com/nmrugg/stockfish.js", icon: Swords, description: "Engine lokal WebAssembly · GPL v3" },
  { name: "Lichess", href: "https://lichess.org/features", icon: BookOpen, description: "Permainan publik, database opening, dan puzzle · CC0" },
  { name: "Chess.com PubAPI", href: "https://www.chess.com/news/view/published-data-api", icon: Grid2X2, description: "Impor permainan publik (tidak berafiliasi dengan Chess.com)" },
  { name: "Chess Pieces", href: "/pieces/ATTRIBUTION.md", icon: Palette, description: "Cburnett & Merida (GPL v2+), Celtic (MIT) via Lichess" },
  { name: "ObsidianUI", href: "https://www.obsidianui.dev/docs/dashboard-shell", icon: LayoutDashboard, description: "Komponen antarmuka berbasis React dan Tailwind · MIT" },
  { name: "Lisensi & Hak Cipta", href: "/THIRD_PARTY_NOTICES.md", icon: Scale, description: "GNU GPL v3 · Atribusi pihak ketiga & sumber kode", translateName: true },
];

function AboutContent() {
  const { t } = useI18n();
  const storageNotice = AUTH_ENABLED
    ? "Stockfish berjalan di browser. State akun, permainan, catatan, dan progres belajar disimpan di PostgreSQL. Browser menyimpan cache agar perubahan tetap tersedia saat koneksi terputus. Mengambil permainan publik atau puzzle memerlukan koneksi internet."
    : "Stockfish berjalan di browser. Permainan, catatan, dan progres belajar disimpan di perangkat ini. Mengambil permainan publik atau puzzle memerlukan koneksi internet.";
  return (
    <div className="help-layout">
        <div className="prose">
          <h3><Title>Kuda Chess Studio</Title> <span className="about-author">by FechL</span></h3>
          <p>{t("Ruang untuk menganalisis permainan dan berlatih catur, langsung di browser Anda.")}</p>
          <ul>
            {features.map(([name, description]) => (
              <li key={name}><Title as="strong">{t(name)}</Title>{": "}{t(description)}</li>
            ))}
          </ul>
          <div className="study-tip">
            <ShieldCheck size={18} />
            <p>{t(storageNotice)}</p>
          </div>
          <p className="about-legal-note">
            {t("Kuda Chess Studio © 2026 FechL · Lisensi GNU GPL v3. Proyek independen dan tidak berafiliasi dengan Lichess maupun Chess.com.")}{" "}
            <a href="/LICENSE.txt" target="_blank" rel="noreferrer">GPL v3</a>
            {" · "}
            <a href="https://github.com/FechL/chess-analyzer" target="_blank" rel="noreferrer">GitHub</a>
          </p>
        </div>
        <div className="help-sources">
          <span className="section-label">{t("SUMBER & TEKNOLOGI")}</span>
          {sources.map(({ name, href, icon: Icon, description, translateName }) => (
            <a key={name} href={href} target="_blank" rel="noreferrer">
              <Icon size={18} />
              <div><strong>{translateName ? t(name) : name}</strong><span>{t(description)}</span></div>
              <ArrowRight size={15} />
            </a>
          ))}
        </div>
    </div>
  );
}

export function AboutPage({ onBack }: { onBack: () => void }) {
  const { t } = useI18n();
  return (
    <div className="page about-page">
      <header className="about-page-header">
        <button className="icon-button back-icon" onClick={onBack} aria-label={t("Kembali")} title={t("Kembali")}><ArrowLeft size={20} /></button>
        <Title as="h1">{t("Tentang")}</Title>
      </header>
      <AboutContent />
    </div>
  );
}

export default function AboutModal({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  return <Modal title={t("Tentang")} onClose={onClose} wide><AboutContent /></Modal>;
}
