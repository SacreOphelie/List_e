export type User = {
  id: number;
  lastName: string;
  firstName: string;
  email: string;
};

export type CreateUserResult = {
  ok: boolean;
  errors: Record<string, string>; // champ -> message
  general?: string;
};

export async function createUser(payload: Record<string, unknown>): Promise<CreateUserResult> {
  let res;

  // On utilise FormData pour gérer l'upload de fichiers (photo de profil)
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    // On ignore seulement les valeurs vraiment absentes (pas false !)
    if (value === null || value === undefined || value === "") return;

    if (typeof value === "boolean") {
      formData.append(key, value ? "true" : "false");
    } else {
      formData.append(key, value as string | Blob);
    }
  });


  try {
    res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users`, {
      method: "POST",
      headers: {
        Accept: "application/ld+json",
      },
      body: formData,
    });
  } catch {
    // réseau coupé, API éteinte, CORS bloqué...
    return { ok: false, errors: {}, general: "Impossible de joindre le serveur." };
  }

  if (res.status === 201) {
    return { ok: true, errors: {} };
  }

  if (res.status === 422) {
    const data = await res.json();
    const errors: Record<string, string> = {};

    for (const v of data.violations ?? []) {
      // on garde le premier message de chaque champ
      if (!errors[v.propertyPath]) errors[v.propertyPath] = v.message;
    }

    return { ok: false, errors };
  }

  console.error("Statut API :", res.status, await res.text());
  return { ok: false, errors: {}, general: "Une erreur est survenue, réessaie plus tard." };
}

export async function emailExists(email: string): Promise<boolean> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/check-email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error("Vérification impossible");
  return (await res.json()).exists;
}