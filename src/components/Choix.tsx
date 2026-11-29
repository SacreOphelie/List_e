"use client";

import { useState,useLayoutEffect,useRef } from "react";
import {motion} from "motion/react";
import Step from "@/components/Step";

type Choix = "createur" | "visiteur";
const StepDataCrea = [
    { titre: "Créez un compte", texte: "Accédez à votre espace personnel en quelques secondes pour centraliser toutes vos envies et gérer vos listes en toute sérénité." },
    { titre: "Créez votre première liste", texte: "Donnez un nom à votre événement et structurez vos envies en un clin d'œil selon l'occasion (Noël, anniversaire, mariage, baptême...)." },
    { titre: "Ajoutez vos envies", texte: "Renseignez les produits qui vous font plaisir en ajoutant des liens, des descriptions, les prix pour guider votre entourage." },
    { titre: "Partagez à vos proches", texte: "Diffusez votre liste en toute sécurité auprès de vos amis et de votre famille via votre réseau ou un lien dédié." }
];

const StepDataVisiteur = [
    { titre: "Créez un compte (optionnel)", texte: "Accédez à votre espace personnel pour retrouver et gérer facilement les listes partagées par vos proches." },
    { titre: "Accédez à vos listes partagées", texte: "Retrouvez la liste de la personne de votre choix grâce au lien de partage reçu ou via vos contacts." },
    { titre: "Explorez les envies", texte: "Parcourez les suggestions et utilisez les filtres pour trouver rapidement le cadeau idéal qui correspond à vos possibilités." },
    { titre: "Réservez ou participez", texte: "Sélectionnez un cadeau ou proposez un budget pour coordonner vos achats avec les autres participants et éliminer le risque de doublon." }
];

export default function Choix() {
    const [choix,setChoix] = useState<Choix>("createur");
    const createurRef = useRef<HTMLDivElement>(null);
    const visiteurRef = useRef<HTMLDivElement>(null);
    const spanRef = useRef<HTMLSpanElement>(null);

    useLayoutEffect(() => {
        const updateSpan = () => {
            const cible = choix === "createur" ? createurRef.current : visiteurRef.current;
            const span = spanRef.current;
            if (!cible || !span) return;
            span.style.width = `${cible.offsetWidth}px`;
            span.style.transform = `translateX(${cible.offsetLeft}px)`;
        };

        updateSpan();
    }, [choix]);

    return(
        <>
            <div className="container-choice">
                <span ref={spanRef}></span>
                <div ref={createurRef} className={` choice ${choix === "createur" ? "active" : ""}`} onClick={() => setChoix("createur")}>Créateur</div>
                <div ref={visiteurRef} className={` choice ${choix === "visiteur" ? "active" : ""}`} onClick={() => setChoix("visiteur")}>Visiteur</div>
            </div>
            {choix === "createur" && (
                <div className="container-createur">
                    {StepDataCrea.map((step,i) => (
                        <Step key={i} titre={step.titre} texte={step.texte} num={i+1} /> 
                    ))}
                </div>
            )}
            {choix === "visiteur" && (
                <div className="container-visiteur">
                    {StepDataVisiteur.map((step,i) => (
                        <Step key={i} titre={step.titre} texte={step.texte} num={i+1} /> 
                    ))}
                </div>
            )}
        </>
    )
}