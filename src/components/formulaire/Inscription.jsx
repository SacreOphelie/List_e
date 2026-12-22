"use client";

import { useState, useEffect } from "react";
import { createUser, emailExists } from "@/lib/getUsers";
import Input from "@/components/formulaire/Input";
import PrimaryButton from "@/components/PrimaryButton";
import SwitchSpan from "@/components/SwitchSpan";
import Image from "next/image";
import IconeSupprimer from "@/components/icones/Supprimer";
import Loading from "@/components/formulaire/Loading";
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

const messageErrors = {
  lastName: "Le nom est requis.",
  firstName: "Le prénom est requis.",
  email: "L'email est requis.",
  plainPassword: "Le mot de passe est requis.",
  passwordMismatch: "Les mots de passe ne correspondent pas.",
  plainPasswordConfirm: "Les mots de passe ne correspondent pas.",
};

const visibilityOptions = [
    { value: true, label: "Public" },
    { value: false, label: "Privé" },
];

export default function InscriptionForm() {

  // Valeurs des champs 
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [plainPassword, setPlainPassword] = useState('');
  const [plainPasswordConfirm, setPlainPasswordConfirm] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState(null);
  const [isPublic, setIsPublic] = useState(true);

  // Preview de l'image de profil
  useEffect(() =>{
    return() => {
      if(profilePicturePreview){
        URL.revokeObjectURL(profilePicturePreview);
      }
    }
  }, [profilePicturePreview]);

  // Gestion des erreurs
  const [errors, setErrors] = useState({});

  // gestion du message
  const [message, setMessage] = useState('');

  // Gestions des étapes du formulaire
  const [step, setStep] = useState(1);

  // Gestion du chargement du formulaire
  const [isLoading, setIsLoading] = useState(false);

  // Gestion de la redirection après l'inscription
  const router = useRouter();

  // Gestion des erreurs
  function getErrors(field,value){
    // Detecte les champs vides
    if(!value.trim()){
      return messageErrors[field];
    }
    // Detecte les erreurs email
    // Regex de base d'un mail + règle de HTML5 pour avoir les mêmes règles que l'api
    if (field === "email" && !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(value)) {
      return "L'email n'est pas valide.";
    }
    // Detecte les erreurs pour le mot de passe
    if (field === "plainPassword" && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(value)) {
      return "Le mot de passe doit contenir au moins 8 caractères, dont une minuscule, une majuscule et un chiffre.";
    }
    // Detecte la correspondance du mot de passe
    if (field === "plainPasswordConfirm" && value !== plainPassword) {
      return messageErrors.passwordMismatch;
    }
    return null;
  }

  // Erreur si les champs sont vides ou si les mots de passe ne correspondent pas
  function setError(field,value){
    setErrors((prev) => ({ ...prev, [field]: getErrors(field, value) }));
  }

  // Enlevé les erreurs si les champs sont remplis
  function clearError(field){
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  // Gestion de la preview de l'image de profil
  function handlePictureChange(e) {
    const file = e.target.files?.[0] ?? null;
    clearError("profilePictureFile");

    // limite de 2 Mo pour l'image de profil
    if (file && file.size > 2_000_000) {
      setErrors((prev) => ({ ...prev, profilePictureFile: "L'image ne doit pas dépasser 2 Mo." }));
      setProfilePicture(null);
      setProfilePicturePreview(null);
      e.target.value = "";
      return;
    }

    setProfilePicture(file);
    setProfilePicturePreview(file ? URL.createObjectURL(file) : null);
  }

  // Supprimer l'image de profil
  function removeProfilePicture(){
    setProfilePicture(null);
    setProfilePicturePreview(null);
    clearError("profilePictureFile");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setMessage('');

    const erreurs = {};

    const valeurs = { lastName, firstName, email, plainPassword, plainPasswordConfirm };

    Object.entries(valeurs).forEach(([field, value]) => {
      const erreur = getErrors(field, value);
      if (erreur) erreurs[field] = erreur;
    });

    // Si il y a des erreurs, on les affiche et on arrête l'exécution de la fonction
    if (Object.keys(erreurs).length > 0) {
      setErrors(erreurs);
      return;
    }

    // Si il y a aucune erreur et que l'email n'existe pas encore, on passe à l'étape 2
    if (step === 1) {
      setIsLoading(true);
      try {
        if (await emailExists(email)) {
          setErrors({ email: "Cet email est déjà utilisé." });
          return;
        }
        setStep(2);
      } catch(errorMail) {
        console.error("Erreur lors de la vérification de l'email :", errorMail);
        setMessage("Impossible de vérifier l'email. Veuillez réessayer.");
      }finally{
        setIsLoading(false);
      }
      return;
    }

    setIsLoading(true);
    // Si il n'y a pas d'erreur et qu'on est à l'étape 2, on envoie les données 
    try{
      const result = await createUser({
        lastName,
        firstName,
        email,
        plainPassword,
        profilePictureFile: profilePicture,
        isPublic,
      });
      if(!result.ok){
        // Erreurs
        setErrors(result.errors);
        return;
      }
    }catch(error){
      console.error("Erreur lors de l'inscription :", error);
      setMessage("Une erreur est survenue lors de l'inscription. Veuillez réessayer plus tard.");
    }finally{
      setIsLoading(false);
    }
    toast('Inscription réussie', {
        className: 'toast-success',
        progressClassName: 'toast-progress-bar',
    });
    router.push('/connexion');
  }

  return (
    // noValidate : Empêche le navigateur de valider le formulaire automatiquement, ce qui permet de gérer la validation côté client
    <form onSubmit={handleSubmit} noValidate> 
      {message && <p className="error-message">{message}</p>}
      {step === 1 ? (
          <>
            <div className="form-row">
              <Input name="lastName" placeholder="Nom" error={errors.lastName} onChange={(e) => { setLastName(e.target.value); clearError('lastName'); }} onBlur={(e) => { setError('lastName', e.target.value, messageErrors.lastName); }} value={lastName} />
              <Input name="firstName" placeholder="Prénom" error={errors.firstName} onChange={(e) => { setFirstName(e.target.value); clearError('firstName'); }} onBlur={(e) => { setError('firstName', e.target.value, messageErrors.firstName); }} value={firstName} />
            </div>
            <Input name="email" type="email" placeholder="Email" error={errors.email} onChange={(e) => { setEmail(e.target.value); clearError('email'); }} onBlur={(e) => { setError('email', e.target.value, messageErrors.email); }} value={email} />
            <Input name="plainPassword" type="password" placeholder="Mot de passe" error={errors.plainPassword} onChange={(e) => { setPlainPassword(e.target.value); clearError('plainPassword'); }} onBlur={(e) => { setError('plainPassword', e.target.value, messageErrors.plainPassword); }}  value={plainPassword} />
            <Input name="plainPasswordConfirm" type="password" placeholder="Confirmer le mot de passe" error={errors.plainPasswordConfirm} onChange={(e) => { setPlainPasswordConfirm(e.target.value); clearError('plainPasswordConfirm'); }} onBlur={(e) => { setError('plainPasswordConfirm', e.target.value, messageErrors.plainPasswordConfirm); }} value={plainPasswordConfirm} />
          </>
      ) : (
        <>
          <div className="form-row">
            <p>Choisissez une photo de profil (optionnel)</p>
            <div className="container-img">
              {profilePicturePreview &&(<IconeSupprimer onClick={() => removeProfilePicture()} />)}
              <label htmlFor="photo-profil">Choisir une photo de profil</label>
              <Image src={profilePicturePreview ?? "/images/placeholder.png"} alt="Default Profile" width={100} height={100} />
              <Input
                id="photo-profil"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => handlePictureChange(e)}
              />
            </div>
            {errors.profilePictureFile && <p className="error-message">{errors.profilePictureFile}</p>}
          </div>
          <div className="form-row">
            <div className="container-visibility">
              <p><strong>Visibilité :</strong> 
                {isPublic ? " Tous le monde peut voir votre compte" : " Une demande vous est envoyé pour chaque utilisateur"}
              </p>
              <SwitchSpan options={visibilityOptions} value={isPublic} onChange={setIsPublic} />
            </div>
          </div>
        </>
      )}
      <div className="formulaire-btn">
        {step === 2 && (
          <PrimaryButton type="button" onClick={() => setStep(1)} text="Retour"  />
        )}
        <PrimaryButton type="submit" text={isLoading ? <Loading /> : step === 1 ? "Suivant" : "Créer un compte"} disabled={isLoading} className=" primary-button right"/>
      </div>
    </form>
  );
}