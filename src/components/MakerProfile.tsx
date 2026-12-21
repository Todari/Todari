import Link from "next/link";

const productCases = [
  {
    href: "/work/forcletter#dm-design",
    topic: "제품 기획 · UX 디자인",
    title: "“링크”라는 댓글이 달리면 어떤 DM이 나갈까?",
    body: "여러 게시물에서 서로 다른 자료를 나눠 줄 때 링크가 뒤바뀌지 않도록 댓글 키워드와 발송 문구를 한 카드에 담았습니다. AI가 만든 규칙도 크리에이터가 확인해야 적용됩니다.",
  },
  {
    href: "/writing/marketing-reels-pipeline",
    topic: "마케팅 자동화",
    title: "릴스 5편의 검토본 10개를 29분 만에 만든 과정",
    body: "녹화한 제품 화면과 대본을 대조하고 음성·자막을 입혀 1배속과 1.5배속으로 만듭니다. 다음 광고 소재를 고를 때는 가입자의 제품 사용과 재방문 기록도 반영했습니다.",
  },
  {
    href: "/writing/auto-dm-recovery",
    topic: "서비스 운영",
    title: "DM 복구 한도를 50건에서 5건으로 줄인 이유",
    body: "한 계정에서 나흘 동안 답장 전송이 약 620번 거절됐습니다. 밀린 답장을 한꺼번에 보내면 새 댓글까지 다시 막힐 수 있어, 5분마다 검토하는 복구 후보를 최대 5건으로 제한했습니다.",
  },
];

const growthCases = [
  {
    href: "/work/forcletter#geo-loop",
    topic: "SEO 자동화",
    title: "검색 유입이 줄면 글을 되돌릴까?",
    body: "검색어별로 실제 노출된 글을 찾아 자동으로 수정합니다. 클릭과 노출을 함께 비교해 복원할 글을 고르고, 그사이 사람이 편집한 글은 건드리지 않습니다.",
  },
  {
    href: "/work/forcletter#ai-citations",
    topic: "AI 검색 · GEO",
    title: "AI가 글을 인용하고도 제품 이름은 빼놓을 때",
    body: "AiBright에서 포크레터 글을 인용한 AI 답변을 살펴봤습니다. 사용법만 따로 인용해도 어느 제품의 기능인지 알 수 있게 작성과 검수 기준을 바꿨습니다.",
  },
  {
    href: "/writing/ad-attribution-cohort",
    topic: "광고 예산",
    title: "지난달 가입자를 오늘 광고의 성과에서 빼기",
    body: "가입 후 24시간까지만 유입 정보를 채우게 했습니다. 광고 예산을 나눌 때는 가입 후 14일을 모두 관찰한 사용자 중 실제 결제한 사람 수와 광고비를 비교합니다.",
  },
];

export function ForcletterOperations() {
  return (
    <section id="growth-operations" aria-labelledby="operations-heading" className="mt-16 sm:mt-24">
      <div className="section-head">
        <h2 id="operations-heading" className="section-heading">포크레터를 키우는 일</h2>
        <Link href="/work/forcletter#dm-volume" className="portfolio-link">집계 기준 <span aria-hidden="true">→</span></Link>
      </div>
      <p className="mt-5 text-base leading-7 text-neutral-600">
        <time dateTime="2026-12-21">2026년 12월 21일</time> 집계 기준, 월간 활성 크리에이터는 <strong>6,136명</strong>입니다.
        최근 30일간 인스타그램 댓글에 자동으로 보낸 DM은 <strong>76,288건</strong>입니다.
      </p>
      <div className="mt-7 grid items-center gap-x-10 gap-y-6 sm:grid-cols-[auto_1fr] sm:gap-x-12">
        <figure className="justify-self-center">
          <video
            aria-label="포크레터 광고주 캠페인 마케팅 릴스"
            className="w-48 rounded-xl bg-neutral-900 sm:w-52"
            controls
            playsInline
            preload="none"
            poster="/work/forcletter/reel-adam-campaign.jpg"
            width={1080}
            height={1920}
          >
            <source src="/work/forcletter/reel-adam-campaign.mp4" type="video/mp4" />
            <a href="/work/forcletter/reel-adam-campaign.mp4">마케팅 릴스 영상 열기</a>
          </video>
          <figcaption className="mt-3 text-center text-[13px] text-neutral-600">실제 광고 집행 소재 · Adam 내레이션 · 17초</figcaption>
        </figure>
        <ul className="product-stories space-y-6">
          {productCases.map(({ href, topic, title, body }) => (
            <li key={href}>
              <Link href={href} className="group block">
                <p className="story-topic">{topic}</p>
                <h3 className="mt-1 text-lg leading-snug font-semibold tracking-tight decoration-1 underline-offset-4 group-hover:underline sm:text-xl">{title}</h3>
                <p className="mt-1.5 leading-7 text-neutral-600">{body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <ul className="stories mt-8 border-t border-[var(--portfolio-rule)]">
        {growthCases.map(({ href, topic, title, body }) => (
          <li key={href}>
            <Link href={href}>
              <p className="story-topic">{topic}</p>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function MakerProfile() {
  return (
    <footer className="mt-20 pb-10 sm:mt-28">
      <section id="about" tabIndex={-1} aria-labelledby="about-heading">
        <h2 id="about-heading" className="section-heading">지금까지 해온 일</h2>
        <p className="mt-4 max-w-2xl leading-7 text-neutral-600">
          미피랩스에서 서비스 기획과 디자인으로 일을 시작했습니다. 우아한테크코스에서 프론트엔드를 공부했고, 지금은 링카이브에서 포크레터의 웹·앱과 서버를 개발하고 운영합니다.
        </p>
        <dl className="mt-5 divide-y divide-[var(--portfolio-rule)] border-y border-[var(--portfolio-rule)]">
          {[
            ["링카이브", "프로덕트 엔지니어", "2025.09 – 현재"],
            ["우아한테크코스", "6기 프론트엔드", "2024.02 – 2024.12"],
            ["미피랩스", "서비스 기획·디자인", "2022.01 – 2023.07"],
          ].map(([name, role, period]) => (
            <div key={name} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-4">
              <dt className="flex flex-wrap items-baseline gap-x-3 sm:grid sm:grid-cols-[9rem_1fr]">
                <strong className="font-semibold">{name}</strong><span className="text-[15px] text-neutral-600">{role}</span>
              </dt>
              <dd className="text-sm text-neutral-600 tabular-nums">{period}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <a href="https://github.com/Todari" className="text-link">GitHub ↗</a>
          <a href="https://www.youtube.com/watch?v=Pdi-zj761bM" className="text-link">디자인 시스템 발표 ↗</a>
          <a href="https://www.youtube.com/watch?v=6z_UKO8uWus" className="text-link">Figma 강의 ↗</a>
        </div>
      </section>
      <section id="woosuta" aria-labelledby="woosuta-heading" className="mt-14 sm:mt-20">
        <div className="section-head">
          <h2 id="woosuta-heading" className="section-heading">우수타 <span className="text-lg font-medium text-neutral-500">우리끼리 수다 타임</span></h2>
          <a href="https://www.youtube.com/@우리끼리수다타임" className="portfolio-link">YouTube ↗</a>
        </div>
        <p className="my-4 leading-7 text-neutral-600">동료 개발자들과 부트캠프 이후의 경험을 나누는 팟캐스트를 기획하고 진행했습니다.</p>
        <ul>
          {[
            ["09", "신입 개발자 생존기", "https://youtu.be/k1yPXmv8H6o"],
            ["05", "부트캠프는 아직 유효한가?!", "https://youtu.be/k2JIKx44L5M"],
            ["03", "우리에게 수다가 필요한 이유", "https://youtu.be/007QtdQTLBo"],
            ["02", "그동안 어떻게 지냈나요?", "https://youtu.be/_jlNYmb6NAU"],
          ].map(([episode, title, href]) => (
            <li key={href}>
              <a href={href} className="group flex min-h-12 items-center gap-4 py-2">
                <span className="text-sm text-neutral-600 tabular-nums">EP. {episode}</span>
                <span className="font-medium underline-offset-4 group-hover:underline">{title}</span>
                <span aria-hidden="true" className="ml-auto">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="mt-14 border-t border-[var(--portfolio-rule)] pt-10 sm:mt-20">
        <h2 id="contact-heading" className="text-base text-neutral-600">채용이나 제품 개발 협업은 메일로 연락 주세요.</h2>
        <a href="mailto:hello@todari.dev" className="mt-2 inline-flex min-h-12 items-center gap-2 text-3xl font-semibold tracking-[-0.045em] hover:text-[var(--portfolio-blue)] sm:text-4xl">
          hello@todari.dev <span aria-hidden="true" className="text-2xl">↗</span>
        </a>
      </section>
    </footer>
  );
}
