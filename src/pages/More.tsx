import { ArrowRight, BookOpen, ChevronRight, Info, FolderHeart, GraduationCap, Settings2, UserRound } from "lucide-react";
import { useI18n } from "../lib/i18n";
import { AUTH_ENABLED } from "../lib/features";
import Title from "../components/Title";

const items = [
  { id: "openings", label: "Opening explorer", icon: BookOpen },
  { id: "academy", label: "Akademi catur", icon: GraduationCap },
  { id: "library", label: "Koleksi permainan", icon: FolderHeart },
  ...(AUTH_ENABLED ? [{ id: "profile", label: "Profil", icon: UserRound }] : []),
  { id: "settings", label: "Pengaturan", icon: Settings2 },
  { id: "help", label: "Tentang", icon: Info },
];

export default function MorePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { t } = useI18n();
  return (
    <div className="page more-page">
      <a className="more-brand" href="#home" aria-label={t("Beranda")} onClick={(event) => { event.preventDefault(); onNavigate("home"); }}>
        <span className="brand-icon"><img src="/pieces/wN.svg" alt="" /></span>
        <span><strong>kuda</strong><small>CHESS STUDIO</small></span>
      </a>
      <div className="home-activities more-learning-cards">
        {items.filter((item) => item.id === "academy").map(({ id, label, icon: Icon }) => (
          <button key={id} className="home-activity" onClick={() => onNavigate(id)}>
            <span className="home-activity-icon" aria-hidden="true"><Icon /></span>
            <Title as="h2">{t(label)}</Title>
            <p>{t("Pelajari dasar catur dan tingkatkan keterampilanmu.")}</p>
            <ArrowRight size={17} className="home-activity-arrow" />
          </button>
        ))}
      </div>
      <div className="more-menu">
        {items.map(({ id, label, icon: Icon }) => (
          <button key={id} data-learning={id === "openings" || id === "academy" ? true : undefined} onClick={() => onNavigate(id)}>
            <Icon size={21} aria-hidden="true" />
            <span>{t(label)}</span>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
