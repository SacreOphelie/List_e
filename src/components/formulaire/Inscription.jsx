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
  plainPasswordConfirm: "La confirmation du mot de passe est requise.",
  passwordMismatch: "Les mots de passe ne correspondent pas.",
};

export default function InscriptionForm() {

  // Valeurs des champs 
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [plainPassword, setPlainPassword] = useState('');
  const [plainPasswordConfirm, setPlainPasswordConfirm] = useState('');

  // Gestion des erreurs
  const [errors, setErrors] = useState({});

  // gestion du message
  const [message, setMessage] = useState('');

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
    if (!plainPasswordConfirm){
      erreurs.plainPasswordConfirm = messageErrors.plainPasswordConfirm;
    }
    if (plainPassword !== plainPasswordConfirm){
      erreurs.plainPasswordConfirm = messageErrors.passwordMismatch;
    }

    if (Object.keys(erreurs).length > 0) {
      setErrors(erreurs);
      return;
    }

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
      // Succès de l'inscription
      setMessage("Inscription réussie !");
    }catch(error){
      console.error("Erreur lors de l'inscription :", error);
      setMessage("Une erreur est survenue lors de l'inscription. Veuillez réessayer plus tard.");
    }

  }

  return (
    <form onSubmit={handleSubmit}>
        {message && <p>{message}</p>}
      <div className="form-row">
        <Input name="lastName" placeholder="Nom" error={errors.lastName} onChange={(e) => { setLastName(e.target.value); clearError('lastName'); }} onBlur={(e) => { setError('lastName', e.target.value, messageErrors.lastName); }} />
        <Input name="firstName" placeholder="Prénom" error={errors.firstName} onChange={(e) => { setFirstName(e.target.value); clearError('firstName'); }} onBlur={(e) => { setError('firstName', e.target.value, messageErrors.firstName); }} />
      </div>
      <Input name="email" type="email" placeholder="Email" error={errors.email} onChange={(e) => { setEmail(e.target.value); clearError('email'); }} onBlur={(e) => { setError('email', e.target.value, messageErrors.email); }} />
      <Input name="plainPassword" type="password" placeholder="Mot de passe" error={errors.plainPassword} onChange={(e) => { setPlainPassword(e.target.value); clearError('plainPassword'); }} onBlur={(e) => { setError('plainPassword', e.target.value, messageErrors.plainPassword); }} />
      <Input name="plainPasswordConfirm" type="password" placeholder="Confirmer le mot de passe" error={errors.plainPasswordConfirm} onChange={(e) => { setPlainPasswordConfirm(e.target.value); clearError('plainPasswordConfirm'); }} onBlur={(e) => { setError('plainPasswordConfirm', e.target.value, messageErrors.plainPasswordConfirm); }} />
      <PrimaryButton type="submit" text="Suivant" />
    </form>
  );
}