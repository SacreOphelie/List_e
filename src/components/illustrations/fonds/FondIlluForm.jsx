import Cadeau from "@/components/illustrations/Cadeau";
import Rond from "@/components/illustrations/Rond";
import Shine from "@/components/illustrations/Shine";
import Etoile from "@/components/illustrations/Etoile";

const Illustrations = {
  cadeau: Cadeau,
  rond: Rond,
  shine: Shine,
  etoile: Etoile,
};

const Illus = [
  { id: "1", type: "shine", top: "-5%", left: "-1%", size: 35, rotate: 0, color: "secondaire" },
  { id: "2", type: "cadeau", top: "-10%", left: "12%", size: 45, rotate: 20, color: "primaire" },
  { id: "3", type: "rond", top: "30%", left: "-1%", size: 35, rotate: 10, color: "primaire" },
  { id: "4", type: "etoile", top: "-7%", left: "29%", size: 35, rotate: -25, color: "secondaire" },
  { id: "5", type: "cadeau", top: "52%", left: "-5%", size: 60, rotate: -30, color: "primaire" },
  { id: "6", type: "etoile", top: "80%", left: "-3%", size: 40, rotate: 30, color: "secondaire" },
  { id: "7", type: "rond", top: "-2%", left: "50%", size: 40, rotate: 0, color: "primaire" },
  { id: "8", type: "shine", top: "-5%", left: "75%", size: 30, rotate: 0, color: "secondaire" },
  { id: "9", type: "cadeau", top: "-2%", left: "101%", size: 70, rotate: 31, color: "primaire" },
  { id: "10", type: "shine", top: "20%", left: "108%", size: 35, rotate: 0, color: "secondaire" },
  { id: "11", type: "rond", top: "45%", left: "104%", size: 35, rotate: 0, color: "primaire" },
  { id: "12", type: "cadeau", top: "75%", left: "106%", size: 40, rotate: 40, color: "secondaire" },
  { id: "13", type: "etoile", top: "103%", left: "104%", size: 50, rotate: -10, color: "primaire" },
  { id: "14", type: "shine", top: "103%", left: "-2%", size: 35, rotate: 0, color: "primaire" },
  { id: "15", type: "rond", top: "104%", left: "12%", size: 35, rotate: 0, color: "secondaire" },
  { id: "16", type: "cadeau", top: "114%", left: "25%", size: 45, rotate: 15, color: "primaire" },
  { id: "17", type: "etoile", top: "109%", left: "40%", size: 40, rotate: 15, color: "secondaire" },
  { id: "18", type: "shine", top: "112%", left: "55%", size: 30, rotate: 0, color: "primaire" },
  { id: "19", type: "rond", top: "107%", left: "70%", size: 30, rotate: 180, color: "secondaire" },
  { id: "20", type: "cadeau", top: "112%", left: "85%", size: 40, rotate: 40, color: "pprimaire" },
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
  },
}));

export default function FondIlluForm() {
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