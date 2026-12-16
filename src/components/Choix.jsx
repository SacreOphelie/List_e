"use client";

import { useState,useLayoutEffect,useRef } from "react";
import Step from "@/components/Step";
import SwitchSpan from "@/components/SwitchSpan";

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

const options = [
    { value: "createur", label: "Créateur" },
    { value: "visiteur", label: "Visiteur" },
];

export default function Choix() {
    const [choix, setChoix] = useState("createur");
    const steps = choix === "createur" ? StepDataCrea : StepDataVisiteur;

    return(
        <>
            <SwitchSpan options={options} value={choix} onChange={setChoix} />
            <div key={choix} className={`container-${choix}`}>
                {steps.map((step, i) => (
                    <Step key={i} titre={step.titre} texte={step.texte} num={i + 1} />
                ))}
            </div>
        </>
    )
}