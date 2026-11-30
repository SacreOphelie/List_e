import Collant from "@/components/illustrations/Collant";

export default function Step({titre="",texte="",num=1}){
    return(
        <div className="container-step">
            <Collant />
            <span className="numero-step">0{num}</span>
            <div className="contenu-step">
                <h4>{titre}</h4>
                <p>{texte}</p>
            </div>
        </div>
    )
}