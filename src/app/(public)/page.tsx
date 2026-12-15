import PrimaryButton from "@/components/PrimaryButton";
import "@/styles/home.scss";
import AnimationBulles from "@/components/Bulles/Animation";
import Image from "next/image";
import Cadeau from "@/components/illustrations/Cadeau";
import Rond from "@/components/illustrations/Rond";
import FrontPageScroll from "@/components/pages/FrontPageScroll";

export default function Home() {
  return (
    <FrontPageScroll id="home">
        <div className="left">
          <div className="sous-titre">
            <h2>Ne soyez plus jamais à court d'idées</h2>
          </div>
          <h1><span className="underline">Créez</span> et <span className="underline">partagez</span> vos listes de cadeaux</h1>
          <div className="text">
            <p>Découvrez List.e, l’application idéale pour créer, centraliser et partager vos listes de souhaits. Fini les doublons, les devinettes et le stress des cadeaux : vos proches trouvent directement ce qui vous fait vraiment plaisir.</p>
            <p><strong>créez votre liste de souhaits, partagez-la avec vos proches et explorez leurs envies.</strong></p>
          </div>
          <PrimaryButton text="Créer une liste gratuitement" url="/" />
        </div>
        <div className="right">
          <div className="animation-bulle">
            <AnimationBulles />
          </div>
          <div className="mobile">
            <Rond />
            <Cadeau />
            <Image src="/images/Mobile.png" alt="phone" width={300} height={400} />
          </div>
            <div className="responsive-mobile">
              <div className="plus"></div>
              <div className="smiley"></div>
            </div>
          <p className="sous-texte">* Ce que vous n'aurez plus jamais besoin d'écrire</p>
        </div>
    </FrontPageScroll>
  );
}
