export type RegisterPayload = {
  email: string;
  plainPassword: string;
  firstName: string;
  lastName: string;
};

export type Violation = {
  propertyPath: string;
  message: string;
};

export type RegisterResult =
  | { ok: true }
  | { ok: false; errors: Record<string, string>; general?: string };

export async function createUser(payload: RegisterPayload): Promise<RegisterResult> {
  let res: Response;

  try {
    res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/ld+json",
        Accept: "application/ld+json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // réseau coupé, API éteinte, CORS bloqué...
    return { ok: false, errors: {}, general: "Impossible de joindre le serveur." };
  }

  if (res.status === 201) {
    return { ok: true };
  }

  if (res.status === 422) {
    const data = await res.json();
    const errors: Record<string, string> = {};

    for (const v of (data.violations ?? []) as Violation[]) {
      // on garde le premier message de chaque champ
      if (!errors[v.propertyPath]) errors[v.propertyPath] = v.message;
    }

    return { ok: false, errors };
  }

  console.error("Statut API :", res.status, await res.text());
  return { ok: false, errors: {}, general: "Une erreur est survenue, réessaie plus tard." };
}