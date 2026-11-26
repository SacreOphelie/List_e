import PrimaryButton from "@/components/PrimaryButton";
import "@/styles/home.scss";
import Underline from "@/components/Underline";
import AnimationBulles from "@/components/Bulles/Animation";
import Image from "next/image";
import Cadeau from "@/components/illustrations/Cadeau";
import Rond from "@/components/illustrations/Rond";
import FrontPage from "@/components/FrontPage";

export default function Home() {
  return (
    <FrontPage id="home" suivant="/comment-ca-marche">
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
          <Rond />
          <Cadeau />
          <div className="animation-bulle">
            <AnimationBulles />
          </div>
          <div className="mobile">
            <Image src="/images/Mobile.png" alt="phone" width={300} height={400} />
          </div>
          <p className="sous-texte">* Ce que vous n'aurez plus jamais besoin d'écrire</p>
        </div>
      </div>
    </FrontPage>
  );
}
