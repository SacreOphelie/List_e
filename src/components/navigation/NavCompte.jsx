"use client";

import '@/styles/nav.scss';
import Logo from '@/components/Logo';
import Link from 'next/link';
import Fleche from '@/components/illustrations/Fleche';
import { useRouter } from 'next/navigation';
import {linksCompte} from '@/lib/pages';
import IconeDeconnexion from '@/components/icones/Deconnexion';
import { usePathname } from 'next/navigation';

export default function NavLogo() {

  const router = useRouter();
  const pathname = usePathname();
  // On utilise un état pour forcer le re-render du composant lorsque l'index actif change, ce qui permet de mettre à jour la classe "active" sur le lien correspondant.
  const active = linksCompte.findIndex(({href})=> href === "/profil" ? pathname === "/profil" : pathname.startsWith(href));

  return (
    <nav className="nav-compte">
      <Link href="/" className="logo"><Logo /></Link>
      <Link href="/" className="return">
          <Fleche onClick={() => router.push("/")} />
          <p>Retour au site</p>
      </Link>
      <ul>
        {linksCompte.map((link,i) => (
          <li key={link.href} className={active === i ? 'active' : ''}>
            <span></span>
            <Link href={link.href} >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="deconnexion">
        <IconeDeconnexion />
        <p>Déconnexion</p>
      </div>
    </nav>
  );
}
