import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-center gap-6 border-b bg-white p-4">
      <Link href="/">Dashboard</Link>
      <Link href="/ufw">UFW</Link>
      <Link href="/nginx">Nginx</Link>
      <Link href="/bind9">BIND9</Link>
    </header>
  );
}
