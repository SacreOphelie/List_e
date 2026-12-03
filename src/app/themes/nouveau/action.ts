"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

export async function createTheme(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const res = await fetch(`${process.env.API_URL}/api/themes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/ld+json",
      Accept: "application/ld+json",
    },
    body: JSON.stringify({
      name: formData.get("name"),
      description: formData.get("description"),
    }),
  });

  // erreurs de validation renvoyées par Symfony
  if (res.status === 422) {
    const data = await res.json();
    const fieldErrors: Record<string, string> = {};
    for (const v of data.violations ?? []) {
      fieldErrors[v.propertyPath] = v.message;
    }
    return { fieldErrors };
  }

  if (!res.ok) {
    return { error: `Erreur ${res.status}, le thème n'a pas été créé.` };
  }

  revalidatePath("/themes"); // rafraîchit la liste
  redirect("/themes");
}