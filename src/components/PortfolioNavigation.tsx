"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./PortfolioNavigation.module.css";

export default function PortfolioNavigation() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <nav className="portfolio-width flex min-h-[var(--portfolio-header)] items-center justify-between" aria-label="포트폴리오 메뉴">
        <Link href="/" className={styles.brand} aria-label="Todari 홈" aria-current={pathname === "/" ? "page" : undefined}>
          <svg aria-hidden="true" className="h-auto w-full" viewBox="0 0 144 58" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5">
            <path d="M5 19C16 15 41 9 57 10M30 14Q21 35 17 51" />
            <path d="M40 31C32 28 22 49 33 48C41 47 47 28 40 29C33 30 40 42 53 34M68 29C60 23 44 47 54 46C61 45 74 19 78 6Q58 56 73 42L82 32M95 28C88 19 71 46 81 43Q87 42 96 26C88 45 93 48 106 30M107 26L102 41C107 31 115 19 119 25M127 23C116 45 124 40 139 27" />
            <path d="m131 11-1 2" strokeWidth="6" />
          </svg>
        </Link>
        <div className={styles.links}>
          <Link href="/#about">소개</Link>
          <Link href="/works" aria-current={pathname === "/works" ? "page" : pathname.startsWith("/work/") ? "location" : undefined}>프로젝트</Link>
          <Link href="/writing" aria-current={pathname === "/writing" ? "page" : pathname.startsWith("/writing/") ? "location" : undefined}>글</Link>
          <a href="https://github.com/Todari" className="hidden sm:inline-flex">GitHub <span aria-hidden="true">↗</span></a>
          <Link href="/#contact">연락</Link>
        </div>
      </nav>
    </header>
  );
}
