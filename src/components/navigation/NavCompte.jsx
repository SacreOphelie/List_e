"use client";

import '@/styles/nav.scss';
import Logo from '@/components/Logo';
import Link from 'next/link';
import Fleche from '@/components/illustrations/Fleche';
import { useRouter } from 'next/navigation';
import {linksCompte} from '@/lib/pages';
import IconeDeconnexion from '@/components/icones/Deconnexion';

export default function NavLogo() {

  const router = useRouter();

  return (
    <nav className="nav-compte">
      <Link href="/" className="logo"><Logo /></Link>
      <Link href="/" className="return">
          <Fleche onClick={() => router.push("/")} />
          <p>Retour au site</p>
      </Link>
      <ul>
        {linksCompte.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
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
