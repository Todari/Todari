import type { Metadata } from "next";
import Link from "next/link";
import { ArticleShell, Callout, Code, H2, P } from "../shell";

const title = "캐시가 있는데도 화면 일곱 개가 1.5초 넘게 걸린 이유";

export const metadata: Metadata = {
  title,
  description: "AiBright의 추천 카드가 요청마다 규칙 계산을 다시 돌려 Node 이벤트 루프를 막고 있었습니다. 계산 결과를 다시 쓰는 조건을 정해 화면 일곱 개의 응답을 1초 안으로 줄인 기록입니다.",
  alternates: { canonical: "https://todari.dev/writing/plan-card-event-loop" },
};

const responseTimes = [
  ["질문", "1.87초", "0.21초"],
  ["인사이트", "1.85초", "0.59~0.70초"],
  ["놓친 출처", "1.78초", "0.16초"],
  ["개요", "1.67초", "0.22~0.30초"],
  ["순위", "1.65초", "0.20초"],
  ["URL", "1.59초", "0.17~0.22초"],
  ["출처", "1.57초", "0.21~0.26초"],
] as const;

export default function Page() {
  return (
    <ArticleShell
      label="AiBright · 서버 렌더링"
      title={title}
      date="2026.11"
      intro="AiBright는 무거운 집계 결과를 이미 캐시하고 있었습니다. 그런데도 두 번째로 여는 화면이 1.5초 넘게 걸렸고, Suspense로 감싼 카드 바깥의 화면 뼈대조차 먼저 나오지 않았습니다. 느린 것은 쿼리가 아니라 그 위에서 도는 계산이었습니다."
    >
      <H2>느린 화면에만 있는 것을 찾았습니다</H2>
      <P>
        운영 서버에 화면을 직접 요청해 응답을 끝까지 받는 시간을 쟀습니다. 집계 캐시가 차 있는 두 번째 요청인데도 화면 일곱 개는 1.57~1.87초가 걸렸습니다.
        답변과 상품 화면은 0.1~0.3초였습니다.
      </P>
      <P>
        느린 화면은 첫 바이트부터 1.5초 넘게 늦었습니다. 그 시점 컨테이너의 CPU 사용률은 0%여서, 뒤에서 도는 다른 작업 때문도 아니었습니다.
        두 무리의 컴포넌트를 비교하자 차이가 하나 나왔습니다. 느린 일곱 화면에는 모두 오른쪽에 추천 액션 카드가 있었습니다.
      </P>

      <H2>Suspense로 감싸도 뼈대가 먼저 나가지 못했습니다</H2>
      <P>
        추천 카드는 요청마다 규칙 계산을 처음부터 다시 했습니다. 규칙이 읽는 집계는 캐시에 있었지만 계산한 결과는 남겨 두지 않았습니다.
        카드를 <a className="underline underline-offset-4" href="https://react.dev/reference/react/Suspense">Suspense</a>로 감싸 두었으니, 카드가 늦어도 나머지 화면은 먼저 나가야 했습니다.
      </P>
      <P>
        Suspense가 도움이 되는 때는 기다리는 동안 다른 일을 할 수 있을 때입니다. DB의 응답을 기다린다면 그 사이에 화면 뼈대를 보낼 수 있습니다.
        규칙 계산은 기다림이 아니라 CPU를 계속 쓰는 동기 작업입니다. 계산이 끝날 때까지{" "}
        <a className="underline underline-offset-4" href="https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop">Node의 이벤트 루프</a>가 멈추고, 뼈대를 내보낼 차례도 오지 않습니다.
      </P>

      <H2>무엇이 그대로일 때 다시 써도 될까요</H2>
      <P>
        계산 결과를 저장하면 빨라지지만, 사용자가 액션을 완료로 바꿨는데 카드가 예전 상태로 남으면 안 됩니다. 그래서 결과를 찾는 기준과 아직 써도 되는지 확인하는 값을 나눴습니다.
      </P>
      <ul className="list-disc space-y-2 pl-5 text-base leading-8 text-neutral-700 sm:text-[17px]">
        <li><strong>찾는 기준</strong> — 집계 결과 객체와 화면의 경로, 언어, 링크 모양입니다. 집계를 다시 하면 객체가 바뀌어 예전 계산을 찾지 못합니다.</li>
        <li><strong>확인하는 값</strong> — 등록한 액션, 저장한 실행 가이드, 승인한 브랜드 정보, 질문 언어입니다. 요청마다 새로 읽고, 하나라도 달라졌으면 다시 계산합니다.</li>
      </ul>
      <Code>{`// 집계 결과 객체가 키다. 집계가 버려지면 계산 결과도 함께 사라진다
const planCache = new WeakMap<object, Map<string, PlanEntry>>();

// 사용자가 바꾸는 값은 매번 읽어 비교한다
const stamp = JSON.stringify([generation, actions, guides, facts, locales]);
const hit = planCache.get(detail.questionMonitoring)?.get(key);

if (hit && hit.stamp === stamp && Date.now() - hit.at < 30 * 60_000) {
  return hit.value;
}`}</Code>
      <P>
        사이트 기술 점검이나 상품 분류처럼 덜 급한 입력은 비교하지 않고, 30분이 지나면 다시 계산합니다. 실패한 계산은 저장하지 않습니다.
        저장한 객체는 여러 요청이 함께 쓰므로 받은 쪽에서 값을 고치지 않는다는 규칙도 두었습니다.
        같은 집계와 같은 액션이면 다시 계산하지 않고, 액션 상태가 바뀌면 다시 계산하는지는 테스트로 남겼습니다.
      </P>

      <H2>캐시가 빈 첫 방문은 따로 재야 했습니다</H2>
      <P>
        캐시가 찬 화면만 재면 놓치는 시간이 있습니다. 새 수집이나 배포 직후 처음 여는 화면은 종류에 따라 4.9~13초가 걸렸습니다.
        미리 채워 두는 작업이 집계만 만들고 화면별 조회는 비워 두었기 때문입니다.
        응답을 보낸 뒤 기본 화면 열 개를 실제 방문과 같은 조건으로 한 번씩 불러 두게 바꾸자, 아무도 열지 않았던 브랜드의 첫 방문이 0.13~0.6초로 나왔습니다.
      </P>

      <H2>결과와 남은 시간</H2>
      <table className="w-full table-fixed border-collapse text-left text-sm tabular-nums">
        <caption className="pb-2 text-left font-semibold">운영 서버의 응답을 끝까지 받은 시간 · 2026.11.13</caption>
        <thead className="border-y border-slate-200 bg-slate-50">
          <tr><th scope="col" className="p-2.5">화면</th><th scope="col" className="p-2.5">수정 전</th><th scope="col" className="p-2.5">수정 후</th></tr>
        </thead>
        <tbody className="divide-y divide-slate-200 border-b border-slate-200">
          {responseTimes.map(([screen, before, after]) => (
            <tr key={screen}><th scope="row" className="p-2.5 font-medium">{screen}</th><td className="p-2.5">{before}</td><td className="p-2.5 font-bold text-[#2347b7]">{after}</td></tr>
          ))}
        </tbody>
      </table>
      <Callout>
        브랜드 한 곳을 두 번째로 요청한 결과이며, 브라우저가 화면을 그리는 시간은 포함하지 않습니다.
        인사이트는 HTML이 1.3MB여서 직렬화하는 시간이 남아 있습니다. 기본이 아닌 기간이나 조건을 고르면 첫 조회에서는 여전히 계산을 기다립니다.
        미리 채우는 작업이 도는 도중에 연 화면은 4~18초가 걸렸습니다.
      </Callout>
      <P>
        함께 읽기: <Link className="underline underline-offset-4" href="/work/geo-seo-automation#dashboard-publication-cache">새 수집 결과를 공개한 직후에도 대시보드를 바로 여는 캐시</Link>,{" "}
        <Link className="underline underline-offset-4" href="/writing/geo-aggregation-memory">75만 멘션 집계의 메모리 줄이기</Link>
      </P>
    </ArticleShell>
  );
}
