"use client";

import Bulle from "@/components/Bulles/Bulle";
import { motion, AnimatePresence } from "motion/react";
import { useState,useEffect } from "react";

const messages = [
  "Qu’est ce que tu veux pour Noël ?",
  "Tu voudrais quoi pour ton anniversaire ?",
  "J’offre quoi pour le mariage ?",
  "J'espère juste que personne d'autre n'a eu la même idée...",
  "Je veux lui offrir un livre, mais j'ai peur qu'elle l'ait déjà.",
  "Tu connais sa taille exacte ?",
  " Tu as le lien exact de l'article ou le nom de la marque ?",
  "Le baptême c'est prévu à quelle date déjà ?",
  "On peut séparer le montant pour ce gros cadeau ?",
  "Tu sais s'il y a un thème particulier pour la fête ?",
]
// Animation des bulles de discussion
export default function AnimationBulles(){
    const [step, setStep] = useState(0);

    // On utilise un useEffect pour mettre à jour l'état "step" toutes les 2 secondes, ce qui déclenche l'affichage des bulles de discussion.
    useEffect(() => {
        const interval = setInterval(() => {
            setStep((prev) => prev+1);
        },2000)
        return () => clearInterval(interval);
    }, []);

    // On calcule le nombre de bulles à afficher en fonction de l'étape actuelle, avec un maximum de 5 bulles.
    const count = Math.min(step, 5);
    const ids = Array.from({ length: count }, (_, i) => step - count + i);

    return(
        <>
            <AnimatePresence mode="popLayout" initial={false}>
                {ids.map((id) => {
                const isRight = id % 2 === 0;
                return (
                    <motion.div
                        key={id}
                        layout
                        initial={{ y: 100 }}
                        animate={{ y: -10 }}
                        exit={{ y: -115 ,opacity:0}}
                        transition={{
                            type: "spring",
                            bounce: 0.30,
                            duration: 1,
                            layout: {
                            type: "spring",
                            bounce: 0.25,
                            duration: 1,
                            },
                        }}
                        className="bulle-container"
                    >
                    <Bulle
                        message={messages[id % messages.length]}
                        couleur={isRight ? "couleur-primaire" : "couleur-secondaire"}
                    />
                    </motion.div>
                );
                })}
            </AnimatePresence>
        </>
    )
}