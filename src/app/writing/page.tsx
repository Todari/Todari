import type { Metadata } from "next";
import Link from "next/link";
import { aggregationDecision, attributionDecision, forcletterDesignDecisions, recoveryDecision } from "@/data/portfolio-decisions";

export const metadata: Metadata = {
  title: "기술 글",
  description:
    "포크레터의 앱 화면 전환과 MySQL 조회 계획, AI 에이전트의 동시성 제어, 광고 실험과 마케팅 자동화 등 제품을 만들고 운영하며 내린 판단을 기록합니다.",
  alternates: { canonical: "https://todari.dev/writing" },
};

const posts = [
  ...forcletterDesignDecisions.map((item) => ({
    slug: item.slug,
    label: item.context,
    title: "articleTitle" in item ? item.articleTitle : item.title,
    description: item.choice,
  })),
  {
    slug: "plan-card-event-loop",
    label: "서버 렌더링",
    title: "캐시가 있는데도 화면 일곱 개가 1.5초 넘게 걸린 이유",
    description:
      "추천 카드가 요청마다 규칙 계산을 다시 돌려 Node 이벤트 루프를 막고 있었습니다. Suspense로도 풀리지 않던 이유와, 계산 결과를 다시 써도 되는 조건을 정한 과정입니다.",
  },
  {
    slug: "geo-aggregation-memory",
    label: "메모리 최적화",
    title: "75만 멘션 집계를 2.5GB 컨테이너 안에 넣기",
    description:
      aggregationDecision.pressure,
  },
  {
    slug: "metronome-clock-sync",
    label: "오디오 동기화",
    title: "120 BPM에서 첫 두 박만 늦어진 이유",
    description:
      "시작 기기와 방의 박 기준이 달랐습니다. 업로드 지연 세 가지를 주고 첫 두 클릭의 간격을 수정 전후로 비교했습니다.",
  },
  {
    slug: "auto-dm-recovery",
    label: "DM 장애 대응",
    title: recoveryDecision.title,
    description: "같은 계정에서 나흘간 반복된 거절을 하나의 장애로 보고, 발송 결과가 불분명한 댓글과 다시 보내도 될 댓글을 구분한 과정입니다.",
  },
  {
    slug: "native-web-layout-compatibility",
    label: "앱과 웹",
    title: "앱과 웹의 업데이트 시차를 다루는 법",
    description:
      "아이폰 듀오에서 탭·포키·빠른 실행의 관계를 맞췄습니다. 앱과 웹이 따로 업데이트되는 상황을 CSS 변수의 기본값과 양쪽 호환 경로로 다룬 과정입니다.",
  },
  {
    slug: "token-lifecycle",
    label: "외부 API",
    title: "토큰 4,800개의 수명주기",
    description:
      "일시적인 외부 API 장애와 사용자 연결 해제에 서로 다른 복구 경로를 둔 상태 머신. 제목의 4,800개는 2026-08 당시 규모입니다.",
  },
  {
    slug: "ec2-oom-incident",
    label: "서버 장애 대응",
    title: "새벽 3시의 OOM을 시스템으로 되돌리기",
    description:
      "수동 재부팅으로 복구한 뒤 스왑·임계 경보·CloudWatch 복구 동작을 설정했습니다. 재발 시험과 근본 원인 제거가 남은 사고 대응 기록입니다.",
  },
  {
    slug: "ad-attribution-cohort",
    label: "광고 기여도",
    title: "광고가 데려온 가입자를 서버 기준으로 다시 세기",
    description:
      attributionDecision.pressure,
  },
  {
    slug: "marketing-reels-pipeline",
    label: "마케팅 자동화",
    title: "광고 릴스를 검토본까지 자동으로 만들기",
    description:
      "대본을 촬영한 화면과 대조해 검토본을 만들고, 가입 이후의 사용과 재방문 기록을 다음 광고 소재 선정에 반영했습니다.",
  },
] as const;

export default function Page() {
  return (
    <main className="portfolio-page portfolio-width min-h-screen pt-10 pb-16 sm:pt-16">
      <header className="mb-3 border-b border-[var(--portfolio-rule)] pb-7">
        <h1 className="page-title">기술 글</h1>
        <p className="mt-3 leading-7 text-neutral-600">제가 만든 서비스가 예상과 다르게 움직였던 순간과, 원인을 찾아 설계를 바꾼 과정을 씁니다.</p>
      </header>
      <ul className="stories">
        {posts.map(({ slug, label, title, description }) => (
          <li key={slug}>
            <Link href={`/writing/${slug}`}>
              <p className="story-topic">{label}</p>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
