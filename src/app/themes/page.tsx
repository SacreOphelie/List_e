import FrontPage from "@/components/FrontPage";
import "@/styles/theme.scss";
import Underline from "@/components/Underline";
import CardTheme from "@/components/CardTheme";

export default function Home() {
  return (
    <FrontPage id="theme">
      <div className="wrapper">
        <div className="titre">
          <h1><Underline text="Thèmes" /></h1>
          <p>Associez une ambiance visuelle et une palette de couleurs uniques à vos listes pour les distinguer en un coup d'œil. </p>
        </div>
        <div className="container-card-theme">
          <CardTheme />
        </div>
      </div>
    </FrontPage>
  );
}
