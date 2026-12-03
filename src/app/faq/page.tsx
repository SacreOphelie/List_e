import FrontPage from "@/components/FrontPage";
import Underline from "@/components/Underline";
import "@/styles/faq.scss";

export default function FAQ() {
  return (
    <FrontPage id="faq">
      <div className="wrapper">
        <h1><Underline text="FAQ" /></h1>
      </div>
    </FrontPage>
  );
}
