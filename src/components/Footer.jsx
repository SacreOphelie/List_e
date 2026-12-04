import "@/styles/footer.scss";
import Logo from "@/components/Logo";

export default function Footer(){
    return(
        <footer>
            <div className="feuille wrapper">
                <div className="container">
                    <div className="footer-logo">
                        <Logo />
                    </div>
                    <div className="politique">
                        <p>Politiques des cookies</p>
                        <p> Politiques de confidentialités</p>
                        <p>Mentions légales</p>
                    </div>
                </div>
                <div className="container">
                    <div className="contact">
                        <p>Un problème ou une question ? <strong>Contactez-nous</strong></p>
                        <p>list.e@gmail.com</p>
                    </div>
                </div>
                <div className="container">
                    <div className="droit">
                        <p> &copy; 2027 List.e - Tous droits réservés - PhélieGraphiste </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}