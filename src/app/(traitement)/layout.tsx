import NavLogo from "@/components/navigation/NavLogo";

export default function CompteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header><NavLogo /></header>
      <main>{children}</main>
    </>
  );
}