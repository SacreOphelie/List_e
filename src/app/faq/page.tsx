import FrontPage from "@/components/FrontPage";
import Ellipse from "@/components/Ellipse";
import "@/styles/faq.scss";
import FAQComponent from "@/components/FAQComponent";
import Cadeau from "@/components/illustrations/Cadeau";
import Rond from "@/components/illustrations/Rond";
import Footer from "@/components/Footer";

const FaqData = [
    { question: "Dois-je avoir un compte pour voir une liste ?", response: "Non, vous pouvez consultez les listes publiques si votre proche les a partagées avec vous. Cependant, la liste sera donc disponible que via le lien partagé." },
    { question: "Puis-je personnaliser l'apparence de ma liste ?", response: "Absolument ! Vous pouvez choisir parmi les thèmes disponibles ou opter pour un thème personnalisé." },
    { question: "Est-ce que le propriétaire de la liste voit les cadeaux réservés ?", response: "Idéalement, non, mais il est possible si vous le souhaitez de voir les cadeaux réservés." },
    { question: "Est-ce que je peux partager à plusieurs un gros cadeau ?", response: "Pour les cadeaux de + de 25 euros il est possible de demander à partager." },
];

export default function FAQ() {
  const nbEllipses = 18; // Nombre d'ellipses à afficher

  return (
    <FrontPage id="faq" footer={<Footer />}>
      <div className="wrapper">
        <h1 className="underline">FAQ</h1>
        <div className="feuille-faq ombre">
        <Cadeau />
        <Rond />
          <div className="container-ellipse">
            {Array.from({ length: nbEllipses }).map((_, index) => (
              <Ellipse key={index} />
            ))}
          </div>
          <div className="container-faq">
            {FaqData.map((faq, index) => (
              <div key={index} className="ligne-faq">
                <FAQComponent key={index} question={faq.question} response={faq.response} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </FrontPage>
  );
}
