import FrontPage from "@/components/FrontPage";
import Underline from "@/components/Underline";
import Ellipse from "@/components/Ellipse";
import "@/styles/faq.scss";

export default function FAQ() {
  const nbEllipses = 15; // Nombre d'ellipses à afficher

  return (
    <FrontPage id="faq">
      <div className="wrapper">
        <h1><Underline text="FAQ" /></h1>
        <div className="feuille-faq ombre">
          <div className="container-ellipse">
            {Array.from({ length: nbEllipses }).map((_, index) => (
              <Ellipse key={index} />
            ))}
          </div>
          <div className="container-faq">
            test test test
          </div>
        </div>
      </div>
    </FrontPage>
  );
}
