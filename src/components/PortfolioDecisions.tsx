import Link from "next/link";
import { forcletterEngineeringCases } from "@/data/forcletter-engineering";
import { aggregationDecision, forcletterDesignDecisions, haengdongAllocationDecision, metronomeSyncDecision } from "@/data/portfolio-decisions";

const decisions = [
  {
    ...aggregationDecision,
    more: { href: "/work/geo-seo-automation#scheduled-enqueue-retry", label: "큐 등록 재시도" },
    related: { href: "/work/geo-seo-automation#comparable-answer-kpis", label: "노출률 비교 기준" },
  },
  {
    ...metronomeSyncDecision,
    more: { href: "/work/metronomdeul#tempo-event-budget", label: "연주자별 변경 한도" },
    related: { href: "/work/metronomdeul#live-tempo-phase", label: "재생 중 템포 변경" },
  },
  {
    context: "행동대장 · 개인 포크",
    title: "멤버 삭제와 분담액 재계산을 한 트랜잭션에 묶은 이유",
    choice: "멤버를 지우면 분담 내역도 함께 지워졌습니다. 삭제 전에 영향받는 청구를 찾아 같은 트랜잭션에서 청구 총액을 남은 사람에게 다시 배분하고, 마지막 참여자가 빠진 청구를 삭제했습니다.",
    result: "모의 DB에서 수정 전에는 10,001원 중 6,000원만 남았습니다. 수정 후 두 사람은 5,000원과 5,001원을 부담합니다. 이때 기존에 고정한 분담액도 다시 계산됩니다.",
    href: "/work/haengdong#member-removal-settlement",
    more: { href: "/work/haengdong#query-error-boundaries", label: "오류 시 화면 복구" },
    linkLabel: "정산 합계 검증",
    related: { href: haengdongAllocationDecision.href, label: "원팀의 고정 분담액 계산" },
  },
];

export default function PortfolioDecisions() {
  return (
    <section id="decisions" tabIndex={-1} aria-labelledby="decisions-heading" className="outline-none">
      <div className="section-head">
        <h2 id="decisions-heading" className="section-heading">포크레터 개발 노트</h2>
        <Link href="/work/forcletter" className="portfolio-link">프로젝트 소개 <span aria-hidden="true">→</span></Link>
      </div>
      <div id="forcletter-engineering">
        <ul className="stories">
          {forcletterDesignDecisions.map(({ context, title, choice, slug }) => (
            <li key={slug}>
              <Link href={`/writing/${slug}`}>
                <p className="story-topic">{context}</p>
                <div>
                  <h3>{title}</h3>
                  <p>{choice}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <details className="reading-list">
          <summary>다른 구현과 회귀 테스트</summary>
          <ul>
            {forcletterEngineeringCases.map(({ id, title }) => (
              <li key={id}><Link href={`/work/forcletter#${id}`}>{title}</Link></li>
            ))}
            <li><Link href="/work/forcletter#poki-action-execution">AI 작업의 중복 실행 방지</Link></li>
            <li><Link href="/work/forcletter#admin-stats-cache">배포 직후 통계 캐시 복구</Link></li>
          </ul>
        </details>
      </div>
    </section>
  );
}

export function OtherDecisions() {
  return (
    <section className="mt-16 sm:mt-24" aria-labelledby="other-decisions-heading">
      <div className="section-head">
        <h2 id="other-decisions-heading" className="section-heading">다른 프로젝트에서</h2>
        <Link href="/works#engineering" className="portfolio-link">주제별로 보기 <span aria-hidden="true">→</span></Link>
      </div>
      <ul className="stories">
        {decisions.map(({ context, title, choice, result, href, linkLabel, related, more }) => (
          <li key={href}>
            <article>
              <p className="story-topic">{context}</p>
              <div>
                <h3><Link href={href}>{title}</Link></h3>
                <p>{choice}</p>
                <p>{result}</p>
                <div className="mt-2 flex flex-wrap gap-x-5">
                  <Link href={href} className="text-link">{linkLabel}</Link>
                  <Link href={related.href} className="text-link">{related.label}</Link>
                  <Link href={more.href} className="text-link">{more.label}</Link>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
