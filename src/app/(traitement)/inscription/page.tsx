"use client";

import FrontPage from "@/components/pages/FrontPage";
import Fleche from "@/components/illustrations/Fleche";
import {useRouter} from "next/navigation";
import "@/styles/connexion.scss";
import Link from "next/link";
import InscriptionForm from "@/components/formulaire/Inscription";
import FondIlluForm from "@/components/illustrations/fonds/FondIlluForm";

export default function Inscription(){
    const router = useRouter();
    return(
        <FrontPage id="inscription">
            <div className="mini-wrapper">
                <Link href="/" className="return">
                    <Fleche onClick={() => router.push("/")} />
                    <p>Retour au site</p>
                </Link>
                <h1 className="underline">Créer un compte</h1>
                <div className="formulaire">
                    <p className="texte-connexion">Déjà un compte ?<Link href="/connexion"><span> Se connecter</span></Link></p>
                    <div className="formulaire-inscription">
                        <InscriptionForm />
                    </div>
                    <FondIlluForm />
                </div>
            </div>
        </FrontPage>
    )
}