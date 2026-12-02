import FrontPage from "@/components/FrontPage";
import "@/styles/theme.scss";
import Underline from "@/components/Underline";
import CardTheme from "@/components/CardTheme";
import { getThemes } from "@/lib/getThemes";

export default async function Themes() {
  const themes = await getThemes();

  return (
    <FrontPage id="theme">
      <div className="wrapper">
        <div className="titre">
          <h1><Underline text="Thèmes" /></h1>
          <p>Associez une ambiance visuelle et une palette de couleurs uniques à vos listes pour les distinguer en un coup d'œil. </p>
        </div>
        <div className="container-card-theme">
          {themes.map((theme) => {
            const firstImage = theme.themeImages?.[0];
            const imageUrl = firstImage
              ? `${process.env.API_URL}/images/themes/${firstImage.imagePath}`
              : null;

            return (
              <CardTheme
                key={theme.id}
                name={theme.name}
                description={theme.description}
                themeImages={imageUrl}
              />
            );
          })}
        </div>
      </div>
    </FrontPage>
  );
}
