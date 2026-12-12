import '@/styles/nav.scss';
import Logo from '@/components/Logo';
import Link from 'next/link';

export default function NavLogo() {

  return (
    <nav className="wrapper">
      <Link href="/" className="nav-logo"><Logo /></Link>
    </nav>
  );
}
