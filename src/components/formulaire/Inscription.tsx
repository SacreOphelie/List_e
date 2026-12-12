"use client";

import { useState } from "react";
import { createUser, RegisterResult } from "@/lib/getUsers";

export default function InscriptionForm() {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    
    const result: RegisterResult = await createUser({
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
      <input name="firstName" placeholder="Prénom" />
      {errors.firstName && <p>{errors.firstName}</p>}

      <input name="lastName" placeholder="Nom" />
      {errors.lastName && <p>{errors.lastName}</p>}

      <input name="email" type="email" placeholder="Email" />
      {errors.email && <p>{errors.email}</p>}

      <input name="plainPassword" type="password" placeholder="Mot de passe" />
      {errors.plainPassword && <p>{errors.plainPassword}</p>}
      <button type="submit">Créer mon compte</button>
    </form>
  );
}