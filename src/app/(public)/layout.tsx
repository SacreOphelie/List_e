import NavPublic from "@/components/navigation/NavPublic";

export default function CompteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header><NavPublic /></header>
      <main>{children}</main>
    </>
  );
}