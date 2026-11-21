import { createContext, useContext } from "react";
export const DEFAULT_ENGINE_ARROW_COLOR = "#d5a047";
export const DEFAULT_ANNOTATION_ARROW_COLOR = "#4596e8";
export type Appearance = {
  engineArrowColor?: string;
  annotationArrowColor?: string;
  showCoordinates?: boolean;
  notationStyle: "letters" | "pieces" | "both";
  pieceTheme: "classic" | "merida" | "celtic";
  colorMode: "light" | "dark" | "system";
};
export const AppearanceContext = createContext<Appearance>({
  showCoordinates: true,
  notationStyle: "letters",
  pieceTheme: "classic",
  colorMode: "light",
});
export const useAppearance = () => useContext(AppearanceContext);
export function pieceAsset(
  color: string,
  type: string,
  theme: Appearance["pieceTheme"],
) {
  return (
    "/pieces/" +
    (theme === "classic" ? "" : theme + "/") +
    color +
    type.toUpperCase() +
    ".svg"
  );
}
