"use client";

import FrontPage from "@/components/pages/FrontPage";
import Fleche from "@/components/illustrations/Fleche";
import {useRouter} from "next/navigation";
import "@/styles/connexion.scss";
import Link from "next/link";

export default function Connexion(){
    const router = useRouter();
    return(
        <FrontPage id="connexion">
            <div className="return">
                <Fleche onClick={() => router.back()} />
                <p>Retour au site</p>
            </div>
            <h1 className="underline">Connexion</h1>
            <div className="formulaire">
                <p>Pas de compte ? <Link href="/inscription">Créer un compte</Link></p>
            </div>
        </FrontPage>
    )
}