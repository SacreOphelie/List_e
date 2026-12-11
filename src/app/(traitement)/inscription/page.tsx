"use client";

import FrontPage from "@/components/FrontPage";
import Fleche from "@/components/illustrations/Fleche";
import {useRouter} from "next/navigation";
import "@/styles/connexion.scss";
import Link from "next/link";

export default function Inscription(){
    const router = useRouter();
    return(
        <FrontPage id="inscription">
            <div className="return">
                <Fleche onClick={() => router.back()} />
                <p>Retour au site</p>
            </div>
            <h1 className="underline">Inscription</h1>
            <div className="formulaire">
                <p>Déjà un compte ?<Link href="/connexion">Se connecter</Link></p>
                <div className="formulaire-inscription">
                    
                </div>
            </div>
        </FrontPage>
    )
}