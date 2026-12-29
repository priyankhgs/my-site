import Link from "next/link";
import { Figtree } from "next/font/google";
import s from "./Header.module.css";

const figtree = Figtree({ subsets: ["latin"] });

export default function Header() {
  return (
    <header className={`${s.wrap} ${figtree.className}`}>
      <div className={s.nav}>
        <Link href="/" className={s.logo}>◆ ledgerly.</Link>
        <nav className={s.links}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href="#">How It Works</a>
          <a href="#">Pricing</a>
        </nav>
        <div className={s.actions}>
          <a href="#" className={s.login}>Log in</a>
          <a href="#" className={s.button}>Start for free</a>
        </div>
      </div>
    </header>
  );
}