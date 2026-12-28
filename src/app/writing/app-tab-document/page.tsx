import type { Metadata } from "next";
import Link from "next/link";
import { ArticleShell, Callout, Code, H2, P } from "../shell";

const title = "탭을 옮길 때마다 앱이 웹 문서를 새로 열고 있었다";

export const metadata: Metadata = {
  title,
  description: "포크레터 iOS 앱에서 탭을 왕복할 때 새로 열리던 웹 문서를 2회에서 0회로 줄였습니다. 문서는 그대로 두고 방문 기록만 남긴 설계와 확인 범위를 정리했습니다.",
  alternates: { canonical: "https://todari.dev/writing/app-tab-document" },
};

const roundTrips = [
  ["Safari", "0회", "0회"],
  ["앱 · iOS 26.5", "2회", "0회"],
  ["앱 · iOS 27.2", "2회", "0회"],
] as const;

export default function Page() {
  return (
    <ArticleShell
      label="포크레터 · iOS 앱"
      title={title}
      date="2026.11"
      intro="포크레터 iOS 앱에서 내 페이지와 광고 제안을 오가면 본문이 처음부터 다시 그려졌습니다. 같은 웹을 Safari에서 열면 그런 일이 없었습니다. 컴포넌트를 가볍게 만드는 대신 앱이 탭을 옮기는 방식을 바꿨습니다."
    >
      <H2>Safari에서는 문서가 그대로 남았습니다</H2>
      <P>
        탭을 옮기면 화면이 깜빡였고, 내 페이지에서는 불러오기 실패 안내나 전체 스켈레톤이 잠깐 보였습니다.
        같은 웹 소스를 띄우고 내 페이지에서 광고 제안으로 갔다가 돌아오는 동안 문서가 몇 번 교체되는지 셌습니다.
        Safari에서는 한 번도 바뀌지 않았고, 앱에서는 두 번 모두 새 문서가 열렸습니다.
      </P>
      <P>
        문서가 바뀌면 React 상태와 메모리 캐시, 스크롤 위치가 함께 사라집니다.
        컴포넌트의 렌더링을 아무리 줄여도 이 깜빡임은 남습니다.
      </P>

      <H2>처음에는 이유가 있는 동작이었습니다</H2>
      <P>
        앱의 탭바는 네이티브이고 화면은 웹뷰였습니다. 탭을 누르면 앱이 웹의 함수를 부르고, 웹은 <code>location.assign</code>으로 그 주소를 새로 열었습니다.
        iOS에서 화면 왼쪽 끝을 밀어 뒤로 가려면 웹뷰에 방문 기록이 남아야 했기 때문입니다.
      </P>
      <P>
        9월에는 이 방식을 그대로 두고 기다리는 시간만 줄였습니다. 조회 결과를 브라우저에 저장해 다시 연 보고서가 저장된 값으로 먼저 뜨게 했습니다.
        스테이징에서 보고서를 다시 열 때 API 요청은 12회에서 6회로, 스켈레톤은 8개에서 0개로 줄었습니다.
        문서를 다시 여는 비용은 그때도 알고 있었지만, 뒤로 밀기를 실제 기기에서 다시 검증해야 해서 다음 과제로 남겼습니다.
      </P>

      <H2>SwiftUI 화면이 올라온 뒤에도 문서는 뒤에서 새로 열렸습니다</H2>
      <P>
        11월에는 많이 쓰는 화면부터 SwiftUI로 옮겼습니다. 홈과 광고 제안 같은 탭의 첫 화면은 이제 웹뷰 위에 네이티브로 뜹니다.
        그런데 탭을 누르면 앱은 여전히 같은 함수를 불렀습니다. 네이티브 화면에 가려 보이지도 않는 웹 문서가 뒤에서 새로 열리고 있었습니다.
      </P>
      <P>네이티브 화면끼리 오갈 때 필요한 것은 새 문서가 아니라 방문 기록 한 건이었습니다.</P>

      <H2>문서는 두고 주소만 기록합니다</H2>
      <P>
        네이티브 탭 사이를 이동하면 SwiftUI 화면을 바로 바꾸고, 밑에 있는 웹 문서에는 탭 주소를 fragment로 남깁니다.{" "}
        <a className="underline underline-offset-4" href="https://developer.mozilla.org/en-US/docs/Web/API/History/pushState"><code>history.pushState</code></a>는
        문서를 다시 읽지 않고 방문 기록만 하나 쌓습니다. 뒤로 밀면 fragment가 바뀌고, 앱은 그 값을 읽어 직전 탭을 보여 줍니다. 아래는 핵심만 줄인 코드입니다.
      </P>
      <Code>{`setNativeRoot(target); // SwiftUI 화면을 바꾼다

// 웹 문서는 그대로 두고 방문 기록만 한 건 쌓는다
webView.injectJavaScript(\`
  if (location.href.split("#")[0] === base)
    history.pushState(history.state, "", "#fc-tab=" + tabPath);
\`);`}</Code>
      <P>
        fragment에 적힌 값을 그대로 믿지는 않습니다. 포크레터 주소에서 온 값인지, 정해 둔 다섯 개 탭 가운데 하나인지 확인합니다.{" "}
        <code>#fc-tab=/auth</code>처럼 탭이 아닌 경로는 무시합니다. 이미 열린 탭을 다시 누르면 기록을 쌓지 않고 그 화면을 처음 상태로 되돌립니다.
      </P>

      <H2>편집 중인 화면에서는 먼저 물어봅니다</H2>
      <P>
        웹으로 남은 편집기에는 저장하지 않은 내용이 있을 수 있습니다. 여기서 탭을 누르면 예전처럼 웹에 이동을 맡겨 이탈 확인을 거치고,
        주소가 실제로 바뀐 뒤에 네이티브 화면을 올립니다. 화면부터 바꾸면 이동을 취소한 사람이 쓰던 편집기 대신 다른 탭을 보게 됩니다.
      </P>
      <P>
        내 페이지는 저장된 내용을 먼저 보여 주되, 로그인한 계정과 서버의 최신 초안 버전을 확인하기 전에는 편집과 자동 저장을 열지 않습니다.
        빨리 보이는 화면이 오래된 초안으로 최신 초안을 덮어쓰면 안 되기 때문입니다.
      </P>

      <H2>같은 경로를 다시 왕복했습니다</H2>
      <table className="w-full table-fixed border-collapse text-left text-sm tabular-nums">
        <caption className="pb-2 text-left font-semibold">내 페이지 → 광고 제안 → 내 페이지에서 새로 열린 문서 · 2026.11.19</caption>
        <thead className="border-y border-slate-200 bg-slate-50">
          <tr><th scope="col" className="p-2.5">환경</th><th scope="col" className="p-2.5">수정 전</th><th scope="col" className="p-2.5">수정 후</th></tr>
        </thead>
        <tbody className="divide-y divide-slate-200 border-b border-slate-200">
          {roundTrips.map(([environment, before, after]) => (
            <tr key={environment}><th scope="row" className="p-2.5 font-medium">{environment}</th><td className="p-2.5">{before}</td><td className="p-2.5 font-bold text-[#2347b7]">{after}</td></tr>
          ))}
        </tbody>
      </table>
      <P>
        내 페이지로 돌아왔을 때 전체 스켈레톤과 오류 안내는 더 보이지 않았습니다. 화면 왼쪽 끝을 밀면 상세에서는 목록으로, 탭의 첫 화면에서는 직전 탭으로 돌아왔습니다.
        다른 탭을 거쳐 돌아와도 목록의 같은 카드가 같은 위치에 남아 있었습니다.
      </P>
      <Callout>
        로컬 모의 API와 시뮬레이터에서 센 횟수이며, 운영 환경의 프레임 시간은 재지 않았습니다.
        iOS 26 이상에서 SwiftUI로 옮긴 탭에만 적용됩니다. Android와 이전 iOS에서는 지금도 탭마다 문서를 새로 엽니다.
      </Callout>
      <P>
        함께 읽기: <Link className="underline underline-offset-4" href="/work/forcletter#native-screen-rollout">많이 쓰는 화면부터 SwiftUI로 바꾼 과정</Link>,{" "}
        <Link className="underline underline-offset-4" href="/work/forcletter#query-cache-restore">저장한 조회 결과를 되살리는 순서</Link>
      </P>
    </ArticleShell>
  );
}
