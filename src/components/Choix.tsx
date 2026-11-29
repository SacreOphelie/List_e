"use client";

import { useState,useLayoutEffect,useRef } from "react";
import {motion} from "motion/react";

type Choix = "createur" | "visiteur";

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
                <motion.div 
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1 , y: 0 }}
                transition={{ duration: 0.5 }}
                className="container-createur">
                    createur
                </motion.div>
            )}
            {choix === "visiteur" && (
                <motion.div 
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1 , y: 0 }}
                transition={{ duration: 0.5 }}
                className="container-visiteur">
                    visiteur
                </motion.div>
            )}
        </>
    )
}