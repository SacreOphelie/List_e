"use client";

import { useState } from "react";
import { createUser } from "@/lib/getUsers";
import Input from "@/components/formulaire/Input";
import PrimaryButton from "@/components/PrimaryButton";

export default function InscriptionForm() {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    
    const result = await createUser({
        email: String(form.get("email")),
        plainPassword: String(form.get("plainPassword")),
        firstName: String(form.get("firstName")),
        lastName: String(form.get("lastName")),
    });

    if (result.ok) {
        setErrors({});
        setMessage("Votre compte a été créé avec succès. Vous pouvez maintenant vous connecter.");
        return;
    }
    setMessage(undefined);
    setErrors(result.errors);
  }

  return (
    <form onSubmit={handleSubmit}>
        {message && <p>{message}</p>}
      <div className="form-row">
        <Input name="lastName" placeholder="Nom" error={errors.lastName} />
        <Input name="firstName" placeholder="Prénom" error={errors.firstName} />
      </div>
      <Input name="email" type="email" placeholder="Email" error={errors.email} />
      <Input name="plainPassword" type="password" placeholder="Mot de passe" error={errors.plainPassword} />
      <Input name="plainPasswordConfirm" type="password" placeholder="Confirmer le mot de passe" error={errors.plainPasswordConfirm} />
      <PrimaryButton type="submit" text="Suivant" />
    </form>
  );
}