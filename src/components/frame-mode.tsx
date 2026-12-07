import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type SpreadId = "all" | "sequence" | "feature" | "studio" | "service";

type FrameModeValue = {
  spec: boolean;
  toggleSpec: () => void;
  view: SpreadId;
  setView: (view: SpreadId) => void;
};

const FrameModeContext = createContext<FrameModeValue | null>(null);

export function FrameModeProvider({ children }: { children: ReactNode }) {
  const [spec, setSpec] = useState(false);
  const [view, setView] = useState<SpreadId>("all");
  const value = useMemo(
    () => ({
      spec,
      toggleSpec: () => setSpec((on) => !on),
      view,
      setView,
    }),
    [spec, view],
  );
  return <FrameModeContext.Provider value={value}>{children}</FrameModeContext.Provider>;
}

export function useFrameMode() {
  const value = useContext(FrameModeContext);
  if (!value) throw new Error("Le mode cadre est disponible uniquement dans la feuille");
  return value;
}
