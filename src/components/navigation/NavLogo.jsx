import '@/styles/nav.scss';
import Logo from '@/components/Logo';
import Link from 'next/link';

export default function NavLogo() {

  return (
    <nav className="wrapper nav-logo">
      <Link href="/" className="logo"><Logo /></Link>
    </nav>
  );
}
