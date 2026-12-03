import FrontPage from "@/components/FrontPage";
import Ellipse from "@/components/Ellipse";
import "@/styles/faq.scss";

export default function FAQ() {
  const nbEllipses = 18; // Nombre d'ellipses à afficher

  return (
    <FrontPage id="faq">
      <div className="wrapper">
        <h1 className="underline">FAQ</h1>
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
