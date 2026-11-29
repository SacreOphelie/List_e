import FrontPage from "@/components/FrontPage";
import "@/styles/tuto.scss";
import Underline from "@/components/Underline";
import Choix from "@/components/Choix";

export default function CommentCaMarche() {
  return (
    <FrontPage id="comment-ca-marche">
      <div className="wrapper">
        <h1><Underline text="Comment ça marche ?" /></h1>
        <div className="container">
          <Choix />
        </div>
      </div>
    </FrontPage>
  );
}
