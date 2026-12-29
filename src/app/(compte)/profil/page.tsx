import FrontPage from "@/components/pages/FrontPage";
import "@/styles/profil.scss";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// route api
type Connexion = {
    prenom: string;
    nom: string;
}

export default async function Profil(){

    const token = (await cookies()).get("token")?.value;

    // Si pas de token, rediriger vers la page de connexion
    if(!token) redirect("/connexion");

    // Récupérer les informations de l'utilisateur connecté
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/connexion`, {
        headers : {
            "Authorization": `Bearer ${token}`
        },
        cache: "no-store"
    }).catch(() => null); // api inaccessible

    // token expiré ou invalide, rediriger vers la page de connexion
    if(res?.status === 401) redirect("/connexion");

    // Si l'api est inaccessible
    const user : Connexion | null = res?.ok ? await res.json() : null;

    return(
        <FrontPage id="profil">
            <h1 className="underline">Mon profil</h1>
            {user ? (
                <>
                    <p>{user.prenom}</p>
                    <p>{user.nom}</p>
                </>
            ) : (
                <p>Utilisateur non trouvé</p>
            )}
        </FrontPage>
    )
}