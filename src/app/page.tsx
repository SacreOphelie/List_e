import PrimaryButton from "@/components/PrimaryButton";
import "@/styles/home.scss";
import Underline from "@/components/Underline";

export default function Home() {
  return (
    <div className="page" id="home">
      <div className="papier">
        <div className="slide">
          <div className="wrapper">
            <div className="left">
              <div className="sous-titre">
                <p>Ne soyez plus jamais à court d'idées</p>
              </div>
              <h1><Underline text="Créez"/> et <Underline text="partagez"/> vos listes de cadeaux</h1>
              <div className="text">
                <p>Découvrez List.e, l’application idéale pour créer, centraliser et partager vos listes de souhaits. Fini les doublons, les devinettes et le stress des cadeaux : vos proches trouvent directement ce qui vous fait vraiment plaisir.</p>
                <p><strong>créez votre liste de souhaits, partagez-la avec vos proches et explorez leurs envies.</strong></p>
              </div>
              <PrimaryButton text="Créer une liste gratuitement" url="/" />
            </div>
            <div className="right">
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
