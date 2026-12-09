export type Theme = {
  id: number;
  name: string;
  description: string;
  themeImages?: { imagePath: string }[];
};

export async function getThemes(): Promise<Theme[]> {
  const res = await fetch(`${process.env.API_URL}/api/themes`, {
    cache: "no-store", // pas de cache pendant le développement
  });

  if (!res.ok) {
    throw new Error("Impossible de récupérer les thèmes");
  }

  const data = await res.json();
  return data.member as Theme[]; // la liste est dans la clé "member"
}