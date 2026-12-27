"use client";

import FrontPage from "@/components/pages/FrontPage";
import Fleche from "@/components/illustrations/Fleche";
import {useRouter} from "next/navigation";
import "@/styles/connexion.scss";
import Link from "next/link";
import ConnexionForm from "@/components/formulaire/Connexion";
import FondIlluForm from "@/components/illustrations/fonds/FondIlluForm";

export default function Connexion(){
    const router = useRouter();
    return(
        <FrontPage id="connexion">
            <div className="mini-wrapper">
                <Link href="/" className="return">
                    <Fleche onClick={() => router.push("/")} />
                    <p>Retour au site</p>
                </Link>
                <h1 className="underline">Connexion</h1>
                <div className="formulaire">
                    <p className="texte-connexion">Pas de compte ?<Link href="/inscription"><span> Créer un compte</span></Link></p>
                    <div className="formulaire-connexion">
                        <ConnexionForm />
                    </div>
                    <FondIlluForm />
                </div>
            </div>
        </FrontPage>
    )
}