"use client";

import { useState } from "react";
import { createUser } from "@/lib/getUsers";
import Input from "@/components/formulaire/Input";
import PrimaryButton from "@/components/PrimaryButton";

const messageErrors = {
  lastName: "Le nom est requis.",
  firstName: "Le prénom est requis.",
  email: "L'email est requis.",
  plainPassword: "Le mot de passe est requis.",
  passwordMismatch: "Les mots de passe ne correspondent pas.",
};

export default function InscriptionForm() {

  // Valeurs des champs 
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [plainPassword, setPlainPassword] = useState('');
  const [plainPasswordConfirm, setPlainPasswordConfirm] = useState('');
  const [test1, setTest1] = useState('');
  const [test2, setTest2] = useState('');

  // Gestion des erreurs
  const [errors, setErrors] = useState({});

  // gestion du message
  const [message, setMessage] = useState('');

  // Gestions des étapes du formulaire
  const [step, setStep] = useState(1);

  // Erreur si les champs sont vides ou si les mots de passe ne correspondent pas
  function setError(field,value,errorMessage){
    if(!value.trim()){
      setErrors(prevErrors => ({ ...prevErrors, [field]: errorMessage }));
    }
  }

  // Enlevé les erreurs si les champs sont remplis
  function clearError(field){
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setMessage('');

    const erreurs = {};

    if (!lastName.trim()){
      erreurs.lastName = messageErrors.lastName;
    }
    if (!firstName.trim()){
      erreurs.firstName = messageErrors.firstName;
    }
    if (!email){
      erreurs.email = messageErrors.email;
    }
    if (!plainPassword){
      erreurs.plainPassword = messageErrors.plainPassword;
    }

    if (plainPassword !== plainPasswordConfirm){
      erreurs.plainPasswordConfirm = messageErrors.passwordMismatch;
    }

    // Si il y a des erreurs, on les affiche et on arrête l'exécution de la fonction
    if (Object.keys(erreurs).length > 0) {
      setErrors(erreurs);
      return;
    }

    // Si il y a aucune erreur et que l'étape est 1, on passe à l'étape 2
    if (step === 1) {
      setStep(2);
      return;
    }

    // Si il n'y a pas d'erreur et qu'on est à l'étape 2, on envoie les données 
    try{
      const result = await createUser({
        lastName,
        firstName,
        email,
        plainPassword
      });
      if(!result.ok){
        // Erreurs
        setErrors(result.errors);
        return;
      }
    }catch(error){
      console.error("Erreur lors de l'inscription :", error);
      setMessage("Une erreur est survenue lors de l'inscription. Veuillez réessayer plus tard.");
    }
  }

  return (

    <form onSubmit={handleSubmit}>
        {message && <p>{message}</p>}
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
          <div className="form-row">
            <Input name="test1" placeholder="test"  value={test1} onChange={(e) => { setTest1(e.target.value); }} />
            <Input name="test2" placeholder="test" value={test2} onChange={(e) => { setTest2(e.target.value); }} />
        </div>
      )}
      <div className="container-btn">
        {step === 2 && (
          <PrimaryButton type="button" onClick={() => setStep(1)} text="Retour" />
        )}
        <PrimaryButton type="submit" text={step === 1 ? "Suivant" : "Créer un compte"} className=" primary-button right"/>
      </div>
    </form>
  );
}