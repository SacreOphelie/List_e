/**
 * @typedef {Object} Theme
 * @property {number} id
 * @property {string} name
 * @property {string} description
 * @property {{ imagePath: string }[]=} themeImages
 */

export async function getThemes() {
  const res = await fetch(`${process.env.API_URL}/api/themes`, {
    cache: "no-store", // pas de cache pendant le développement
  });

  if (!res.ok) {
    throw new Error("Impossible de récupérer les thèmes");
  }

  const data = await res.json();
  return data.member; // la liste est dans la clé "member"
}