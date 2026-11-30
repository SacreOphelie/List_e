import type { CSSProperties } from "react";
import Cadeau from "@/components/illustrations/Cadeau";
import Rond from "@/components/illustrations/Rond";
import Shine from "@/components/illustrations/Shine";
import Etoile from "@/components/illustrations/Etoile";

const Illustrations = {
  cadeau: Cadeau,
  rond: Rond,
  shine: Shine,
  etoile: Etoile,
} as const;

type IlluType = keyof typeof Illustrations;
type IlluPalette = "primaire" | "secondaire";

interface Illu {
  id: string;
  type: IlluType;
  top: string;
  left: string;
  size: number;
  rotate?: number;
  color?: IlluPalette;
}

const Illus: Illu[] = [
  { id: "1", type: "shine", top: "30%", left: "-2%", size: 35, rotate: 180, color: "secondaire" },
  { id: "2", type: "etoile", top: "62%", left: "-6%", size: 35, rotate: -39, color: "primaire" },
  { id: "3", type: "rond", top: "99%", left: "-2%", size: 30, rotate: -19, color: "secondaire" },
  { id: "4", type: "rond", top: "30%", left: "20%", size: 30, rotate: -19, color: "primaire" },
  { id: "5", type: "cadeau", top: "65%", left: "23%", size: 40, rotate: 36, color: "secondaire" },
  { id: "6", type: "shine", top: "105%", left: "21%", size: 40, rotate: 0, color: "primaire" },
  { id: "7", type: "shine", top: "40%", left: "50%", size: 30, rotate: 0, color: "secondaire" },
  { id: "8", type: "rond", top: "100%", left: "46%", size: 40, rotate: 0, color: "primaire" },
  { id: "9", type: "cadeau", top: "32%", left: "78%", size: 50, rotate: -20, color: "primaire" },
  { id: "10", type: "etoile", top: "100%", left: "80%", size: 40, rotate: -10, color: "primaire" },
  { id: "11", type: "etoile", top: "35%", left: "102%", size: 35, rotate: -50, color: "primaire" },
  { id: "12", type: "rond", top: "70%", left: "101%", size: 40, rotate: 0, color: "secondaire" },
  { id: "13", type: "cadeau", top: "100%", left: "105%", size: 40, rotate: 30, color: "secondaire" },
];

const items = Illus.map(({ id, type, top, left, size, rotate = 0, color = "primaire" }) => ({
  id,
  Component: Illustrations[type],
  style: {
    top,
    left,
    width: size,
    height: size,
    transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
    "--illu-color": `var(--couleur-${color})`,
  } as CSSProperties,
}));

export default function FondIllu() {
  return (
    <div className="container-fond-illu" aria-hidden="true">
      {items.map(({ id, Component, style }) => (
        <span key={id} className="fond-illu" style={style}>
          <Component />
        </span>
      ))}
    </div>
  );
}