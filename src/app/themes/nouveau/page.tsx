"use client";

import { useActionState } from "react";
import { createTheme, type FormState } from "./action";
import FrontPage from "@/components/FrontPage";

export default function NouveauThemePage() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    createTheme,
    {}
  );

  return (
      <FrontPage >
      <h1>Nouveau thème</h1>
      <form action={formAction}>
        <div>
          <label htmlFor="name">Nom</label>
          <input id="name" name="name" type="text" required maxLength={50} />
          {state.fieldErrors?.name && <p>{state.fieldErrors.name}</p>}
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" required maxLength={200} />
          {state.fieldErrors?.description && (
            <p>{state.fieldErrors.description}</p>
          )}
        </div>

        {state.error && <p>{state.error}</p>}

        <button type="submit" disabled={pending}>
          {pending ? "Enregistrement..." : "Créer le thème"}
        </button>
      </form>
    </FrontPage>
  );
}