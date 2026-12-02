import Image from "next/image";
import Etoile from "@/components/illustrations/Etoile";
import Shine from "@/components/illustrations/Shine";

export default function CardTheme({name="", description="", themeImages=""}) {
    return(
        <div className="card-theme" >
            <div className="contenu">
                <Image src={themeImages} alt="Theme Image" width={300} height={200} />
                <div className="texte">
                    <Etoile />
                    <Shine />
                    <h4>{name}</h4>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    )
}