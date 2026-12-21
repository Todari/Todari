import Image from "next/image";
import Link from "next/link";
import MakerProfile, { ForcletterOperations } from "@/components/MakerProfile";
import PortfolioDecisions, { OtherDecisions } from "@/components/PortfolioDecisions";
import SelectedWork from "@/components/SelectedWork";
import SpaceJourneyWrapper from "@/components/SpaceJourneyWrapper";
import { services } from "@/data/services";
import styles from "./page.module.css";

function Desk() {
  return (
    <nav aria-label="토다리의 작업" className={styles.desk}>
      <a href="#about">
        <span className={styles.photo}>
          <Image src="/work/home/todari.jpg" width={460} height={460} alt="" loading="eager" unoptimized />
          <svg aria-hidden="true" viewBox="0 0 49 32" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3">
            <path d="M17 7l-1 5m13-6-1 5M6 15c5 17 30 15 37-5" />
          </svg>
        </span>
        <span className={styles.caption}>토다리 소개</span>
      </a>
      <Link href="/work/forcletter">
        <Image className={styles.poki} src="/work/home/poki.webp" width={720} height={621} loading="eager" unoptimized alt="" />
        <span className={styles.caption}>포크레터</span>
      </Link>
      <Link href="/work/metronomdeul">
        <Image className={styles.metro} src="/work/home/metronome.svg" alt="" width={310} height={360} unoptimized loading="eager" />
        <span className={styles.caption}>메트로놈들</span>
      </Link>
      <a href="#woosuta">
        <span aria-hidden="true" className={styles.album}>
          <span className={styles.vinyl} />
          <span className={styles.sleeve}>
            <span>우수타</span>
            <svg viewBox="0 0 170 97" fill="currentColor">
              <path d="M79 4C41-8 5 5 4 32 3 52 22 64 44 65l-6 19 26-20c22-3 36-14 36-32C100 18 93 10 79 4Z"/>
              <path d="M147 28C111 11 70 25 68 54c-1 18 16 32 44 33l26 9-7-11c21-3 34-14 35-28 0-12-7-23-19-29Z" fill="#1b1a17"/>
              <path d="m42 26-2 10m17-11-2 10" stroke="#1b1a17" strokeWidth="6" strokeLinecap="round"/>
              <path d="m109 47 1 10m14-11 1 10" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
            </svg>
            <small>우리끼리 수다 타임</small>
          </span>
        </span>
        <span className={styles.caption}>우수타 팟캐스트</span>
      </a>
    </nav>
  );
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="portfolio-page portfolio-width outline-none">
      <a href="#decisions" className="fixed -top-24 left-4 z-50 bg-neutral-900 px-5 py-3 font-semibold text-white focus:top-3">
        대표 사례로 바로 가기
      </a>
      <header className={styles.intro}>
        <div>
          <h1>프로덕트 엔지니어 토다리입니다.</h1>
          <p>
            기획과 디자인으로 일을 시작해 지금은 크리에이터를 위한 <Link href="/work/forcletter">포크레터</Link>를 만들고 있습니다.
            웹과 앱을 혼자 개발하면서 <a href="#decisions">쿼리 실행 계획을 뜯어보고</a>, <a href="#growth-operations">광고 릴스도 직접 만듭니다</a>.
          </p>
        </div>
        <Desk />
      </header>
      <PortfolioDecisions />
      <ForcletterOperations />
      <OtherDecisions />
      <SelectedWork />
      <section id="projects" aria-labelledby="projects-heading" className="mt-16 sm:mt-24">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3">
          <h2 id="projects-heading" className="section-heading">만든 서비스 {services.length}개</h2>
          <Link href="/works#works" className="portfolio-link">목록으로 보기 <span aria-hidden="true">→</span></Link>
        </div>
        <SpaceJourneyWrapper />
      </section>
      <MakerProfile />
    </main>
  );
}
