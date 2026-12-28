import NavCompte from "@/components/navigation/NavCompte";

export default function CompteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header><NavCompte /></header>
      <main>{children}</main>
    </>
  );
}