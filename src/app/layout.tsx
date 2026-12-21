import "@/styles/style.scss";
import Curseur from "@/components/Curseur";
import YbugWidget from "@/components/YbugWidget";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const metadata = {
  title: "List.e",
  description: "Créer votre liste de souhaits et partagez-la avec vos proches !",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr">
      <body>
        <Curseur />
        <YbugWidget>
          {children}
          <ToastContainer position="top-right" autoClose={10000} />
        </YbugWidget>
      </body>
    </html>
  );
}
