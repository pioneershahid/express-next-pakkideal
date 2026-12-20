import Link from "next/link";

export default function Footer() {
  return (
    <footer className="market-footer">
      <span className="market-brand">Deal<span>Pakki</span></span>
      <nav aria-label="Footer navigation">
        <Link href="/user-center/privacy">Privacy</Link>
        <Link href="/user-center/t&c">Terms</Link>
        <Link href="/tasks">Task manager</Link>
      </nav>
    </footer>
  );
}
