import Image from "next/image";
import Etoile from "@/components/illustrations/Etoile";
import Shine from "@/components/illustrations/Shine";

export default function CardTheme() {
    return(
        <div className="card-theme" >
            <div className="contenu">
                <Image src="/images/themes/noel.jpg" alt="Theme" width={300} height={200} />
                <div className="texte">
                    <Etoile />
                    <Shine />
                    <h4>Noël</h4>
                    <p>Identifiez visuellement vos listes de fêtes en un coup d'œil et plongez vos proches dans l'esprit de Noël dès leur arrivée.</p>
                </div>
            </div>
        </div>
    )
}