"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {login} from "@/lib/getUsers";
import Input from "@/components/formulaire/Input";
import PrimaryButton from "@/components/PrimaryButton";
import Loading from "@/components/formulaire/Loading";
import { toast } from 'react-toastify';
import Link from "next/link";

const messageErrors = {
  email: "L'email est requis.",
  password: "Le mot de passe est requis.",
};

export default function ConnexionForm(){
    // Valeurs des champs
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // valeurs des erreurs
    const [errors, setErrors] = useState({});
    
    // gestion du message d'erreur :
    const [message, setMessage] = useState('');

    // gestion du chargement du formulaire
    const [isLoading, setIsLoading] = useState(false);

    // gestion de la redirection
    const router = useRouter();

    // Gestion des erreurs
    function getErrors(field, value){
        // Champs vides
        if(!value.trim()){
            return messageErrors[field];
        }
        // Detecte les erreurs email
        // Regex de base d'un mail + règle de HTML5 pour avoir les mêmes règles que l'api
        if (field === "email" && !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(value)) {
            return "L'email n'est pas valide.";
        }
    }
    
    // Erreur si les champs sont vides ou si les mots de passe ne correspondent pas
    function setError(field,value){
        setErrors((prev) => ({ ...prev, [field]: getErrors(field, value) }));
    }

    // Enlevé les erreurs si les champs sont remplis
    function clearError(field){
        setErrors((prev) => ({ ...prev, [field]: undefined }));
    }

    async function handleSubmit(e){
        e.preventDefault();
        setErrors({});
        setMessage('');

        const erreurs = {};
        const valeurs = { email, password };

        Object.entries(valeurs).forEach(([field, value]) => {
            const erreur = getErrors(field, value);
            if (erreur) erreurs[field] = erreur;
        });

        // Si il y a des erreurs, on les affiche et on arrête l'exécution de la fonction
        if (Object.keys(erreurs).length > 0) {
            setErrors(erreurs);
            return;
        }
        setIsLoading(true);
        // Appel à l'api
        try{
            const result = await login(email.trim(), password);
            if(!result.ok){
                setMessage(result.error ?? "Une erreur est survenue. Veuillez réessayer plus tard.");
                return;
            }
        }catch(error){
            console.error("Erreur lors de la connexion :", error);
            setMessage("Une erreur est survenue. Veuillez réessayer plus tard.");
            return;
        }finally{
            setIsLoading(false);
        }

        toast("Connexion réussie", {
            className: "toast-success",
            progressClassName: "toast-progress-bar",
        });

        router.push('/profil');
    }

    return(
        <form onSubmit={handleSubmit} noValidate>
            {message && <p className="error-message">{message}</p>}
            <Input name="email" type="email" placeholder="Email" error={errors.email} value={email} onChange={(e) => { setEmail(e.target.value); clearError("email"); }}
        onBlur={(e) => setError("email", e.target.value)}/>
            <Input name="password" type="password" placeholder="Mot de passe" error={errors.password} value={password} onChange={(e) => { setPassword(e.target.value); clearError("password"); }}
        onBlur={(e) => setError("password", e.target.value)}/>
        <Link href="#" className="link-mdp">Mot de passe oublié ?</Link>
        <div className="formulaire-btn">
            <PrimaryButton type="submit" text={isLoading ? <Loading /> : "Se connecter"} disabled={isLoading} />
        </div>
        </form>
    )
}