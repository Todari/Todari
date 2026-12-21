import Link from "next/link";
import type { ReactNode } from "react";

export function ArticleShell({
  label,
  title,
  date,
  intro,
  children,
}: {
  label: string;
  title: string;
  date: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="portfolio-page portfolio-width min-h-screen pb-12">
      <article>
        <header className="border-b border-[var(--portfolio-rule)] pt-5 pb-8 sm:pt-9">
          <Link href="/writing" className="portfolio-link mb-5">
            <span aria-hidden="true">←</span> 글 목록
          </Link>
          <h1 className="page-title">{title}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600">
            <span>{label}</span>
            <span className="tabular-nums">{date}</span>
          </p>
          <p className="mt-7 text-[17px] leading-8 text-neutral-700 sm:text-lg">{intro}</p>
        </header>
        <div className="article-body mt-10 space-y-5 [&>h2]:mt-14 [&>a]:underline [&>a]:underline-offset-4">{children}</div>
        <footer className="mt-14 flex flex-wrap justify-between gap-x-6 border-t border-[var(--portfolio-rule)] pt-6">
          <Link href="/writing" className="portfolio-link">← 글 목록</Link>
          <a className="text-link" href="mailto:hello@todari.dev">hello@todari.dev ↗</a>
        </footer>
      </article>
    </main>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="section-heading">
      {children}
    </h2>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-base leading-8 text-neutral-700 sm:text-[17px]">{children}</p>;
}

export function Code({ children }: { children: string }) {
  return (
    <pre className="rounded-md bg-neutral-900 p-4 font-mono text-[13px] leading-6 break-normal whitespace-pre-wrap text-neutral-50 [overflow-wrap:anywhere] sm:p-5">
      <code>{children}</code>
    </pre>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="border-l-2 border-neutral-400 py-1 pl-5 text-base leading-7 text-neutral-700">
      {children}
    </div>
  );
}
