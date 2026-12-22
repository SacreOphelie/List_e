import { cookies } from "next/headers";
import { NextResponse } from "next/server";

// Cette route est appelée par le formulaire de connexion pour vérifier les identifiants de l'utilisateur.
export async function POST(request: Request) {
  const { email, password } = await request.json();

  let res: Response;
  try {
    res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/login_check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Impossible de joindre le serveur." },
      { status: 503 }
    );
  }

  if (res.status === 401) {
    return NextResponse.json(
      { ok: false, error: "Email ou mot de passe incorrect." },
      { status: 401 }
    );
  }

  if (!res.ok) {
    return NextResponse.json(
      { ok: false, error: "Une erreur est survenue, réessaie plus tard." },
      { status: 500 }
    );
  }

  const { token } = await res.json();

  // Le token est rangé dans un cookie que seul le serveur peut lire
  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true, // invisible pour le JS du navigateur
    secure: process.env.NODE_ENV === "production", // HTTPS obligatoire en ligne
    sameSite: "lax", // protège contre l'envoi depuis d'autres sites
    path: "/",
    maxAge: 60 * 60, // 1 h, comme la durée du token Symfony
  });

  return NextResponse.json({ ok: true });
}