import Title from "./Title";
import Select from "./Select";
import { useId } from "react";
import { useI18n } from "../lib/i18n";
import { FULL_ENGINE_ENABLED } from "../lib/features";
import type { Settings } from "../App";

export type EngineOptionsValue = Pick<
  Settings,
  | "engine"
  | "liveEngine"
  | "engineDepth"
  | "analysisMs"
  | "showArrows"
  | "showPieceAnnotation"
  | "multiPV"
>;
export default function EngineOptions({
  value,
  onChange,
  shortcuts = false,
  evaluationBar,
  coachNotes,
}: {
  value: EngineOptionsValue;
  onChange: (next: EngineOptionsValue) => void;
  shortcuts?: boolean;
  evaluationBar?: { checked: boolean; onChange: (checked: boolean) => void };
  coachNotes?: { checked: boolean; onChange: (checked: boolean) => void };
}) {
  const { t } = useI18n();
  const id = useId();
  return (
    <div className="engine-options">
      <div className="settings-section">
        <Title as="label" htmlFor={`${id}-engine`}>{t("Pilih engine")}</Title>
        <Select
          id={`${id}-engine`}
          value={FULL_ENGINE_ENABLED ? value.engine : "lite"}
          onChange={(next) => {
            onChange({
              ...value,
              engine: next as EngineOptionsValue["engine"],
            });
          }}
          options={[
            { value: "lite", label: t("Stockfish 19 Lite") },
            ...(FULL_ENGINE_ENABLED
              ? [{ value: "full", label: t("Stockfish 19 Full") }]
              : []),
          ]}
        />
      </div>
      <div className="settings-section">
        <label className="board-sound-setting">
          <input
            type="checkbox"
            role="switch"
            checked={value.liveEngine}
            aria-keyshortcuts={shortcuts ? "E" : undefined}
            title={t("Live engine") + (shortcuts ? " (E)" : "")}
            onChange={(e) =>
              onChange({
                ...value,
                liveEngine: e.target.checked,
              })
            }
          />
          {t("Live engine")}
        </label>
      </div>
      <div className="settings-section">
        <Title as="label" htmlFor={`${id}-depth`}>{t("Batas depth")}</Title>
        <Select
          id={`${id}-depth`}
          value={String(value.engineDepth)}
          onChange={(next) =>
            onChange({
              ...value,
              engineDepth: Number(next),
            })
          }
          options={[
            { value: "0", label: t("Otomatis · mengikuti waktu") },
            ...[8, 12, 16, 20, 24, 30].map((depth) => ({
              value: String(depth),
              label: `${t("Depth ")}${depth}`,
            })),
          ]}
        />
      </div>
      <div className="settings-section">
        <Title as="label" htmlFor={`${id}-time`}>
          {t("Waktu analisis")}
          {t(" ")}
          <strong>{t(`${value.analysisMs / 1000} detik`)}</strong>
        </Title>
        <input
          id={`${id}-time`}
          type="range"
          min="200"
          max="10000"
          step="100"
          value={value.analysisMs}
          onChange={(e) =>
            onChange({
              ...value,
              analysisMs: Number(e.target.value),
            })
          }
        />
      </div>
      <div className="settings-section">
        <label className="board-sound-setting">
          <input
            type="checkbox"
            role="switch"
            checked={value.showArrows}
            aria-keyshortcuts={shortcuts ? "A" : undefined}
            title={t("Tampilkan panah engine") + (shortcuts ? " (A)" : "")}
            onChange={(e) =>
              onChange({
                ...value,
                showArrows: e.target.checked,
              })
            }
          />
          {t("Tampilkan panah engine")}
        </label>
      </div>
      <div className="settings-section">
        <label className="board-sound-setting">
          <input
            type="checkbox"
            role="switch"
            checked={value.showPieceAnnotation}
            aria-keyshortcuts={shortcuts ? "C" : undefined}
            title={
              t("Tampilkan kategori pada buah") + (shortcuts ? " (C)" : "")
            }
            onChange={(e) =>
              onChange({
                ...value,
                showPieceAnnotation: e.target.checked,
              })
            }
          />
          {t("Tampilkan kategori pada buah")}
        </label>
      </div>
      {evaluationBar && (
        <div className="settings-section">
          <label className="board-sound-setting">
            <input
              type="checkbox"
              role="switch"
              checked={evaluationBar.checked}
              aria-keyshortcuts={shortcuts ? "V" : undefined}
              title={t("Tampilkan bar evaluasi") + (shortcuts ? " (V)" : "")}
              onChange={(e) => evaluationBar.onChange(e.target.checked)}
            />
            {t("Tampilkan bar evaluasi")}
          </label>
        </div>
      )}
      {coachNotes && (
        <div className="settings-section">
          <label className="board-sound-setting">
            <input
              type="checkbox"
              role="switch"
              checked={coachNotes.checked}
              onChange={(event) => coachNotes.onChange(event.target.checked)}
            />
            {t("Tampilkan catatan pelatih")}
          </label>
        </div>
      )}
      <div className="settings-section">
        <Title as="label" htmlFor={`${id}-variations`}>{t("Jumlah variasi")}</Title>
        <Select
          id={`${id}-variations`}
          value={String(value.multiPV)}
          onChange={(next) =>
            onChange({
              ...value,
              multiPV: Number(next),
            })
          }
          options={[1, 2, 3].map((count) => ({
            value: String(count),
            label: t(`${count} variasi`),
          }))}
        />
      </div>
    </div>
  );
}
