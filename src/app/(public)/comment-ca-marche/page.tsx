import FrontPageScroll from "@/components/pages/FrontPageScroll";
import "@/styles/tuto.scss";
import Choix from "@/components/Choix";
import FondIlluTuto from "@/components/illustrations/fonds/FondIlluTuto";

export default function CommentCaMarche() {
  return (
    <FrontPageScroll id="comment-ca-marche">
        <h1 className="underline">Comment ça marche ?</h1>
        <div className="container">
          <FondIlluTuto />
          <Choix />
        </div>
    </FrontPageScroll>
  );
}
