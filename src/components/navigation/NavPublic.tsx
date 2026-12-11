"use client";

import '@/styles/nav.scss';
import Logo from '@/components/Logo';
import IconeCompte from '@/components/icones/Compte';
import Link from 'next/link';
import { useRef,useLayoutEffect,useState } from 'react';
import { usePathname } from 'next/navigation';
import {links} from '@/lib/pages';

export default function NavPublic() {
  const menu_desktop = useRef<HTMLUListElement>(null);
  const selecteur = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // On utilise un état pour forcer le re-render du composant lorsque l'index actif change, ce qui permet de mettre à jour la classe "active" sur le lien correspondant.
  const active = links.findIndex(({href})=> href === "/" ? pathname === "/" : pathname.startsWith(href));

  // mettre à jour la position et la largeur du sélecteur lorsque l'index actif change, afin que le sélecteur suive le lien actif.
  useLayoutEffect(() => {
    const sel = selecteur.current;
    const li = menu_desktop.current?.querySelectorAll('li')[active];
    if (!sel || !li) return;

    sel.style.width = `${li.offsetWidth}px`;
    sel.style.transform = `translateX(${li.offsetLeft}px)`;
  }, [active]);

  return (
    <nav className="wrapper">
      <Link href="/" className="nav-logo"><Logo /></Link>
      <ul ref={menu_desktop} className="menu-desktop">
        <span className="nav-selecteur" ref={selecteur}></span>
        {links.map((link,i) => (
          <li key={link.href}>
            <Link href={link.href} className={active === i ? 'active' : ''}>{link.label}</Link>
          </li>
        ))}
      </ul>
      <div className="nav-burger">
        <Link href="/connexion" className="nav-compte"><IconeCompte /></Link>
        <div className={isOpen ? "menu-burger active" : "menu-burger"}>
          <div className={isOpen ? "span-burger active" : "span-burger"} onClick={() => setIsOpen(!isOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul className="menu-mobile">
            {links.map((link,i) => (
              <li key={link.href}>
                <Link href={link.href} className={active === i ? 'active' : ''} onClick={() => setIsOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
