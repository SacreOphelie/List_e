import FrontPage from "@/components/FrontPage";
import "@/styles/tuto.scss";
import Choix from "@/components/Choix";
import FondIllu from "@/components/illustrations/Fond";

export default function CommentCaMarche() {
  return (
    <FrontPage id="comment-ca-marche">
        <h1 className="underline">Comment ça marche ?</h1>
        <div className="container">
          <FondIllu />
          <Choix />
        </div>
    </FrontPage>
  );
}
