import "@/styles/style.scss";
import Nav from "@/components/Nav";
import Curseur from "@/components/Curseur";
import YbugWidget from "@/components/YbugWidget";

export const metadata = {
  title: "List.e",
  description: "Créer votre liste de souhaits et partagez-la avec vos proches !",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr">
      <body>
        <Curseur />
        <header><Nav /></header>
        <main>
          <YbugWidget>
          {children}
        </YbugWidget>
        </main>
      </body>
    </html>
  );
}
