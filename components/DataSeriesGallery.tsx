"use client";
import CardIndex from "@/components/ui/CardIndex";
import { thumbSrc } from "@/lib/thumbs";
import { type Locale } from "@/lib/i18n";
import { useLocale } from "@/lib/useLocale";

/* ─────────────────────────────────────────────────────────────────────────
   「데이터가 말하는」 연재.
   한 팀·한 대회를 공개 데이터만으로 끝까지 읽는 시리즈. 최신 편이 위로 온다.

   새 편을 추가할 때:
   1. /public/data-[슬러그].ko.html 과 /public/data-[슬러그].html 을 넣는다
   2. app/[locale]/match-analysis/data-series/[슬러그]/page.tsx 를 만든다
      (hwaseong/page.tsx 를 그대로 복사해 src 경로와 META만 바꾸면 된다)
   3. 아래 EPISODES 배열 맨 앞에 한 항목을 추가한다
   ───────────────────────────────────────────────────────────────────────── */

type Episode = {
  slug: string;
  no: string;
  publishedAt: string;
  /** 국문판만 나온 편이면 true. 영문 HTML을 추가하면 항목에서 지운다. */
  koOnly?: boolean;
  /** 연재 본편이 아닌 동반 문서(스카우팅 리포트 등). 번호 자리에 — 를 두고 배지를 단다. */
  companion?: Record<Locale, string>;
  competition: Record<Locale, string>;
  title: Record<Locale, string>;
  sub: Record<Locale, string>;
  /** 목록에서 보이는 두 줄 요약. sub는 상세용으로 남겨둔다. */
  blurb: Record<Locale, string>;
  stats: Record<Locale, readonly (readonly [string, string])[]>;
};

const EPISODES: Episode[] = [
  {
    slug: "kleague2-2026",
    no: "30",
    publishedAt: "2026-12-15",
    koOnly: true,
    competition: {
      en: "K League 2 2026 · all 17 clubs · 272 league matches",
      ko: "하나은행 K리그2 2026 · 17개 구단 · 정규리그 272경기",
    },
    title: {
      en: "K League 2 2026, Club by Club",
      ko: "데이터가 말하는 K리그2 2026, 17팀 편",
    },
    sub: {
      en: "All 17 clubs read through the same frame: the season story, in possession, out of possession, set pieces, and as the score changes. 272 league matches, 744 goals (2.74 a match); home sides won 36.4% and 31.3% were drawn. Each club is described by the numbers that set it apart, with a separate measure of the pre-half-space. Goals, assists and starts agree across the league match reports, the portal's player records and the event pipeline.",
      ko: "17개 구단을 같은 틀 — 시즌 이야기, 공을 가졌을 때, 공이 없을 때, 공이 멈췄을 때, 스코어가 바뀔 때 — 로 읽었다. 정규리그 272경기 744골(경기당 2.74), 홈 승 36.4% · 무승부 31.3%. 팀마다 가장 두드러진 숫자에서 특징과 장단점을 찾았고, 프리 하프스페이스는 따로 쟀다. 선수별 골·도움·선발은 연맹 경기기록부, 포털 부가기록, 이벤트 파이프라인 세 출처가 모두 같다.",
    },
    blurb: {
      en: "Seventeen clubs, one frame. Two promoted, four in the play-offs, one in its first season — each read through the numbers that set it apart.",
      ko: "17개 구단을 한 틀로 끝까지 읽었다. 직행 승격 두 팀, 플레이오프 네 팀, 첫 시즌을 치른 팀까지 — 팀마다 가장 두드러진 숫자에서 특징과 장단점을 찾았다.",
    },
    stats: {
      en: [["17", "clubs, one report each"], ["2.74", "goals a match across 272 league matches"], ["851", "figures, each with a how-to-read line"]],
      ko: [["17", "구단 · 팀마다 한 편"], ["2.74", "정규리그 272경기 경기당 골"], ["851", "그림 · 모두 읽는 법 포함"]],
    },
  },
  {
    slug: "kleague1-2026",
    no: "29",
    publishedAt: "2026-12-15",
    koOnly: true,
    competition: {
      en: "K League 1 2026 · all 12 clubs · 228 league matches",
      ko: "하나은행 K리그1 2026 · 12개 구단 · 정규리그 228경기",
    },
    title: {
      en: "K League 1 2026, Club by Club",
      ko: "데이터가 말하는 K리그1 2026, 12팀 편",
    },
    sub: {
      en: "All 12 clubs read through the same frame: the season story, in possession, out of possession, set pieces, and as the score changes. 228 matches, 582 goals (2.55 a match, a normal year). Home sides won 33.8%, the lowest share in 14 seasons since 2013, and 32.5% were drawn, the highest. Seoul finished 15 points clear, the widest margin since 2018. Goals, assists and starts agree across the league match reports, the portal's player records and the event pipeline.",
      ko: "12개 구단을 같은 틀 — 시즌 이야기, 공을 가졌을 때, 공이 없을 때, 공이 멈췄을 때, 스코어가 바뀔 때 — 로 읽었다. 228경기 582골(경기당 2.55, 평년 수준). 홈 승 33.8%는 2013년 이후 14시즌 중 가장 낮고, 무승부 32.5%는 가장 높다. 우승 서울과 2위의 승점 차 15점은 2018년 이후 가장 크다. 선수별 골·도움·선발은 연맹 경기기록부, 포털 부가기록, 이벤트 파이프라인 세 출처가 모두 같다.",
    },
    blurb: {
      en: "Twelve clubs, one frame, in the season home advantage disappeared: home sides won 33.8%, the lowest share in 14 seasons.",
      ko: "12개 구단을 한 틀로 끝까지 읽었다. 홈팀이 이긴 비율이 14시즌 중 가장 낮았던 시즌 — 팀마다 가장 두드러진 숫자에서 특징과 장단점을 찾았다.",
    },
    stats: {
      en: [["12", "clubs, one report each"], ["33.8%", "home wins, lowest in 14 seasons"], ["612", "figures, each with a how-to-read line"]],
      ko: [["12", "구단 · 팀마다 한 편"], ["33.8%", "홈 승률, 2013년 이후 14시즌 중 가장 낮음"], ["612", "그림 · 모두 읽는 법 포함"]],
    },
  },
  {
    slug: "gimhae",
    no: "28",
    publishedAt: "2026-10-15",
    competition: {
      en: "K League 2 2026 · Gimhae FC · 26 matches, 216-match league pool",
      ko: "하나은행 K리그2 2026 · 김해FC · 26경기 · 리그 216경기 비교",
    },
    title: {
      en: "At Home, at 0-0",
      ko: "집에서, 0-0일 때",
    },
    sub: {
      en: "In the 24 matches with event data Gimhae FC took 12 points (14 from 26 in all) from chances worth 22.1 — a shortfall of 10.1, the largest in K League 2. Almost all of it was lost at home: 2 points from the 11 analysed home matches against an expected 11.2, a 0.3% outcome, while 13 away matches returned 10 against 10.9. The mechanism is the level-score minutes, 46% of the season. There they allow 1.51 xG per 90, the highest in the league, and create 0.57; they score the next goal from level 17.2% of the time against 27.5% implied by their shots. So they concede first, have led for 206 minutes (fewest in the league) and have not scored once while ahead. By phase: own third to final third 26.9% (16th), open-play goals minus xG −0.25 (17th), regains 52.1 per 90 (4th) but 78.7% of them in their own third, opponents' 15-second transition xG 0.451 (1st), 0 goals from corners, one penalty won against six conceded. Of their non-penalty concessions, 38% arrive after 75 minutes.",
      ko: "이벤트 기록이 있는 24경기에서 김해FC는 승점 12를 땄고(시즌 26경기 14점), 같은 경기들의 기대승점은 22.1이다. 미달 10.1은 K리그2에서 가장 크다. 그 미달은 거의 전부 집에서 생겼다 — 분석 대상 홈 11경기 승점 2에 기대 11.2(그 이하로 떨어질 확률 0.3%), 원정 13경기는 승점 10에 기대 10.9로 기대대로다. 메커니즘은 전체의 46%를 차지하는 동점 구간이다. 그 구간에서 허용 xG 1.51/90은 리그 1위, 같은 시간 자기 xG는 0.57이다. 동점에서 다음 골을 넣는 비율 17.2%는 슛의 질로 계산한 27.5%보다 10.3%p 낮다. 그래서 먼저 실점하고, 앞선 시간 206분은 리그 최소이며 앞선 동안 득점은 0이다. 국면별로는 자기 진영→파이널서드 도달 26.9%(16위), 오픈플레이 골−xG −0.25(17위), 탈취 52.1회/90(4위)인데 그 78.7%가 자기 진영, 상대 15초 전환 xG 0.451(1위), 코너킥 득점 0, PK 1개 획득에 6개 허용이다. 비PK 실점의 38%가 75분 이후에 나왔다.",
    },
    blurb: {
      en: "The largest points shortfall in the league, and all of it at home. While the score is level they allow more than anyone and create almost nothing — so they concede first, and have led for fewer minutes than any team.",
      ko: "리그에서 가장 큰 승점 미달, 그리고 그 전부가 홈에서 생겼다. 비기고 있는 동안 가장 많이 내주고 거의 만들지 못한다. 그래서 먼저 먹히고, 앞선 시간은 리그 최소다.",
    },
    stats: {
      en: [["−10.1", "points below expectation, largest in the league"], ["2", "points from 11 home matches worth 11.2"], ["1.51", "xG allowed per 90 while level, highest in the league"]],
      ko: [["−10.1", "기대승점 대비 미달, 리그 최대"], ["2", "분석 대상 홈 11경기 승점, 기대 11.2"], ["1.51", "동점 구간 허용 xG/90, 리그 1위"]],
    },
  },
  {
    slug: "ansan",
    no: "27",
    publishedAt: "2026-10-14",
    competition: {
      en: "K League 2 2026 · Ansan Greeners · 26 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 안산 그리너스 · 26경기 · 리그 212경기 비교",
    },
    title: {
      en: "After the Lead",
      ko: "앞서고 나서",
    },
    sub: {
      en: "On 20 September Ansan led Chungbuk Cheongju 1-0 after 12 minutes and lost 2-3. It was a familiar scene. In the 25 matches with event data they scored first eleven times and won twice (2W 2D 7L): 0.73 points a match after scoring first, the lowest in the league, where the average is 2.00. Across the 14 matches in which they led they dropped 25 points, the most in the league. Ansan are the league's weakest side on performance (0.71 expected points a match), and their total points are about what that deserves; it is the path that is uneven. Once ahead, their defensive actions drop to 25.7 on a 0–100 scale, the deepest of any team when leading; pass share falls to 33% and they face 16.0 shots per 90 while taking 4.0. They conceded 9 in 383 minutes ahead from 7.6 xG — not bad luck, just volume. By phase: the fewest entries and shots, but the best settled-attack finishing (+2.9); the most possessions lost in their own half and 16 goals conceded within 15 seconds of losing the ball; nine penalties given away, seven scored. At home they scored first seven times and took one point. All six remaining matches are away, starting at Suwon Samsung in R28.",
      ko: "9월 20일, 안산은 홈에서 충북청주에 12분 만에 앞섰고 2-3으로 졌다. 낯선 장면이 아니다. 이벤트 25경기에서 먼저 넣은 경기가 11번, 그중 이긴 경기는 둘이다(2승 2무 7패). 선제골 경기의 경기당 승점 0.73은 리그 최하위다(평균 2.00). 앞선 14경기에서 놓친 승점 25점도 리그 최다다. 안산은 경기 내용으로 리그에서 가장 약한 팀이고(경기당 기대승점 0.71), 승점 합계는 그만큼 나왔다. 고르지 않은 건 길이다. 앞서는 순간 수비 행동 위치가 25.7(0–100)로 리드 중 리그 최저까지 내려가고, 패스 점유율 33%, 90분당 슛 4.0개를 쏘는 동안 16.0개를 맞았다. 앞선 383분의 실점 9골은 상대 xG 7.6 — 운이 아니라 양이다. 국면별로는 진입과 슛이 리그 최소지만 지공 마무리는 1위(+2.9), 자기 진영 볼 잃음 1위에 뺏긴 뒤 15초 실점 16골, PK는 9번 내줘 7골을 먹었다. 홈에서 먼저 넣은 7경기의 승점은 1. 남은 6경기는 R28 수원 원정부터 모두 원정이다.",
    },
    blurb: {
      en: "The league's weakest side on performance scored first eleven times and won twice. Once ahead, they dropped deeper than anyone and faced the most shots. Twenty-five points dropped from leads, the most in the league.",
      ko: "경기 내용은 리그 최하위, 그런데 먼저 넣은 경기가 열한 번. 이긴 건 두 번이다. 앞서면 리그에서 가장 깊이 내려서고 가장 많이 맞았다. 리드에서 놓친 승점 25, 리그 최다.",
    },
    stats: {
      en: [["0.73", "points a match after scoring first, league lowest"], ["25", "points dropped from leads, most in the league"], ["1", "point from seven home matches after scoring first"]],
      ko: [["0.73", "선제골 경기의 경기당 승점, 리그 최하위"], ["25", "리드에서 놓친 승점, 리그 최다"], ["1", "홈에서 먼저 넣은 7경기의 승점"]],
    },
  },
  {
    slug: "cheonan",
    no: "26",
    publishedAt: "2026-10-11",
    competition: {
      en: "K League 2 2026 · Cheonan City FC · 26 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 천안시티FC · 26경기 · 리그 212경기 비교",
    },
    title: {
      en: "Same Football, Different Season",
      ko: "같은 축구, 다른 시즌",
    },
    sub: {
      en: "On 31 May Cheonan won 3-1 at Ansan. That was 18 points from 13 matches. Since then: 13 matches, five draws, eight defeats, no wins, down to 14th. The football is the same. Expected points per match were 1.18 before and 1.24 after; non-penalty xG 1.10 and 1.08 a match, xG allowed 1.32 and 1.26. Scoring was on expectation in both halves (14 from 14.3, 12 from 13.0). Conceding flipped: 11 from 17.2 xG, then 19 from 15.1. Dae-han Park, second-best keeper in the league against placement expectation, started R1–14; Seung-gyu Lee and Ju-won Park, who conceded about what was expected, took over — a coincidence in time, not a proven cause. By phase: the most regains, high regains and possessions lost in the league; the lowest settled entry-to-shot rate. Trailing they were the league's best (+6.8 against expectation, 11 goals after regains); leading they conceded 9 in 312 minutes, four of them equalising penalties. Gyeongnam at home is next, in R28.",
      ko: "5월 31일, 천안은 안산 원정에서 3-1로 이겼다. 13경기 승점 18. 그 뒤 13경기는 5무 8패, 한 번도 이기지 못하고 14위까지 내려갔다. 축구는 그대로다. 경기당 기대승점 1.18 → 1.24, PK 제외 xG 1.10 → 1.08, 내준 xG 1.32 → 1.26. 넣은 골은 두 구간 모두 기대만큼(xG 14.3에 14골, 13.0에 12골)이었다. 먹은 골이 뒤집혔다 — xG 17.2에 11골, 그다음은 15.1에 19골. R1–14를 지킨 박대한은 코스 기대 대비 리그 2위 골키퍼였고, 뒤를 이은 이승규·박주원은 기대만큼 먹었다. 시점이 겹칠 뿐 원인은 단정할 수 없다. 국면별로는 탈취·높은 탈취·볼 잃음이 모두 리그 1위, 지공 진입 → 슛은 최하위다. 뒤질 때는 리그 최고(기대 대비 +6.8, 탈취 후 11골), 앞설 때는 312분 동안 9실점, 그중 넷이 PK 동점골이다. 다음 상대는 R28 홈의 경남이다.",
    },
    blurb: {
      en: "Eighteen points from the first 13 matches, no wins in the next 13 — with the same chances made and allowed. The goals conceded flipped in front of goal, right where the goalkeeper changed.",
      ko: "첫 13경기 승점 18, 다음 13경기 무승. 만든 기회도 내준 기회도 같았다. 뒤집힌 건 골문 앞의 실점이고, 그 경계에 골키퍼 교체가 겹친다.",
    },
    stats: {
      en: [["1.38 → 0.33", "points per match before and after R14"], ["1.18 → 1.24", "expected points per match, unchanged"], ["−6.2 → +3.9", "non-penalty goals conceded − xG"]],
      ko: [["1.38 → 0.33", "R14 전후 경기당 승점"], ["1.18 → 1.24", "경기당 기대승점, 그대로"], ["−6.2 → +3.9", "PK 제외 실점 − xG"]],
    },
  },
  {
    slug: "yongin",
    no: "25",
    publishedAt: "2026-10-10",
    competition: {
      en: "K League 2 2026 · Yongin FC · 25 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 용인FC · 25경기 · 리그 212경기 비교",
    },
    title: {
      en: "The Next Goal",
      ko: "다음 골",
    },
    sub: {
      en: "On 1 March, in the first match in the club's history, Yongin fell behind to Cheonan twice and came back twice with Gabriel penalties: 2-2. That became the season. Twelve draws, the second-most in the league, five of them 2-2; 5W 12D 8L and 13th, though 1.46 expected points a match is the level of the seventh-placed team. The gap (−9.1 points, second-largest) is not in the totals: 30 goals from 30.7 xG, and Sungmin Hwang conceding 3.3 fewer than the placement expectation. It is in the order. Level, Yongin scored 10 from 16.1 xG and conceded 18 from 14.4 — 36% of the next goals against 53% expected, the worst in the league. Trailing, they scored 14 from 10.0. Phase by phase: settled attacks while level brought one goal from 4.8 xG (worst in the league); opponents' attacks after a regain cost ten goals from 7.3 xG; set pieces only flowed when behind (3 from 1.1 xG, first). Few shots but the best xG per shot, the fewest recoveries and the slowest counter: a team with few ways to break a 0-0. Jeonnam away is next, in R28.",
      ko: "3월 1일 창단 첫 경기, 용인은 천안에 두 번 먼저 먹고 가브리엘의 PK로 두 번 따라붙었다. 2-2. 그 모양이 시즌이 됐다. 무승부 12번(리그 2위), 그중 2-2가 다섯 번. 5승 12무 8패로 13위지만 경기당 기대승점 1.46은 7위 수준이다. 승점 차 −9.1(리그 2위)은 합계에 있지 않다 — 넣은 골 30에 xG 30.7, 황성민은 코스 기대보다 3.3골 덜 먹었다. 순서에 있다. 동점일 때 10골을 넣고(xG 16.1) 18골을 먹었다(xG 14.4). 다음 골 36%, 기대 53%, 리그 최하위. 뒤질 때는 xG 10.0으로 14골. 국면별로는 동점일 때 지공이 xG 4.8에서 1골(리그 최하위), 상대의 탈취 후 공격에 xG 7.3으로 10실점, 세트피스는 뒤질 때만 터졌다(xG 1.1에 3골, 1위). 슛은 적고 질은 1위, 탈취는 최소, 역습은 가장 느리다 — 0-0을 깨는 길이 좁은 팀이다. 다음 상대는 R28 원정의 전남이다.",
    },
    blurb: {
      en: "Seventh on performance, thirteenth in the table. The goals add up; their order does not. Level, the next goal kept going the other way; behind, Yongin kept coming back. Twelve draws.",
      ko: "경기 내용은 7위, 순위는 13위. 골의 합계는 맞는데 순서가 어긋났다. 동점에서는 다음 골이 반대로 가고, 뒤지면 따라붙었다. 무승부 열두 번.",
    },
    stats: {
      en: [["−9.1", "points below expected, 2nd-largest gap"], ["36%", "next goals won when level, league lowest"], ["12", "draws, 2nd-most in the league"]],
      ko: [["−9.1", "승점 − 기대승점, 리그 2위 차이"], ["36%", "동점일 때 다음 골, 리그 최하위"], ["12", "무승부, 리그 2위"]],
    },
  },
  {
    slug: "paju",
    no: "24",
    publishedAt: "2026-10-09",
    competition: {
      en: "K League 2 2026 · Paju Frontier FC · 25 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 파주 프런티어 FC · 25경기 · 리그 212경기 비교",
    },
    title: {
      en: "The Goals They Kept Out",
      ko: "막아낸 골",
    },
    sub: {
      en: "On 23 August Paju were outplayed at Seoul E-Land, 0.28 to 2.58 in non-penalty xG; ten shots came on target and Wonwoo Ryu saved nine. 1-1. Over 25 matches Paju conceded 28 goals from 37.5 expected (−9.5, the league's best; episode 23's Chungbuk Cheongju sit at the other end on +11.0). The phases say they should concede more: pass share 41.3%, lowest in the league; direct final-third entries first, but entry → shot last; opponents' crosses the most in the league and box entries the second-most. The gap is in the last yard. 78.2% of shots on target were saved, first in the league. Minseung Kim (R1–14) conceded 16 from 52 on target, about as expected; Ryu (R15–27) conceded 8 from 58, 9.1 fewer than the placement expectation and first among league keepers. From R15 xG allowed rose from 1.23 to 1.40 per match while goals conceded fell from 1.46 to 0.75. The attack is the other face: scoring first brought 22 points from 10 matches, conceding first 3 from 11, with no draws after falling behind. Seven 0-1 defeats, eleven matches without a goal. Busan visit next, in R28.",
      ko: "8월 23일 파주는 서울이랜드 원정에서 PK 제외 xG 0.28 : 2.58로 밀렸다. 유효슛 10개 중 9개를 류원우가 막았고, 경기는 1-1. 25경기 실점 28골, 상대 기대득점은 37.5(−9.5, 리그 최대 — 반대편 끝은 23편 충북청주 +11.0). 국면은 더 먹어야 한다고 말한다 — 패스 점유율 41.3%로 최하위, 파이널서드 직선 진입은 1위지만 진입 → 슛은 최하위, 상대 크로스 리그 최다·박스 진입 2위. 차이는 골문 앞 마지막 한 칸에 있다. 유효슛 막은 비율 78.2%로 리그 1위. 김민승(R1–14)은 유효슛 52개에 16실점으로 기대만큼, 류원우(R15–27)는 58개에 8실점으로 코스 기대보다 9.1골 적게 먹었다(리그 골키퍼 1위). R15 이후 경기당 내준 xG는 1.23 → 1.40으로 늘었는데 실점은 1.46 → 0.75로 줄었다. 반대편 얼굴은 공격이다. 먼저 넣은 10경기 승점 22, 먼저 먹은 11경기 승점 3, 먼저 먹고 비긴 경기는 없다. 0-1 패배 7번, 무득점 11경기. 다음 상대는 R28 홈의 부산이다.",
    },
    blurb: {
      en: "The least possession in the league and plenty allowed, yet nine and a half goals fewer conceded than expected. The phases say they should concede more; the last yard, and one goalkeeper, say otherwise.",
      ko: "점유는 리그 최하위, 내주는 기회는 많은데 실점은 기대보다 9.5골 적다. 국면은 더 먹어야 한다고 말하고, 골문 앞 마지막 한 칸과 한 골키퍼가 그 반대를 말한다.",
    },
    stats: {
      en: [["−9.5", "goals conceded below expected, league best"], ["78.2%", "shots on target saved, league best"], ["3", "points from 11 matches after conceding first"]],
      ko: [["−9.5", "실점 − 기대실점, 리그 최대"], ["78.2%", "유효슛 막은 비율, 리그 1위"], ["3", "먼저 실점한 11경기의 승점"]],
    },
  },
  {
    slug: "chungbuk-cheongju",
    no: "23",
    publishedAt: "2026-10-08",
    competition: {
      en: "K League 2 2026 · Chungbuk Cheongju FC · 26 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 충북청주FC · 26경기 · 리그 212경기 비교",
    },
    title: {
      en: "Stoppable Goals",
      ko: "막을 수 있던 골",
    },
    sub: {
      en: "On 18 April Chungbuk Cheongju out-created Gimhae 2.67 to 0.55 in non-penalty xG, went ahead on 79 minutes and conceded in stoppage time to a shot with a 27% chance. It was the eighth match without a win; the first came only in R15. Over 26 matches they conceded 41 goals from 30.0 expected (+11.0, next-worst Yongin +3.7), while allowing the sixth-fewest expected goals and not a single penalty. The phases hold up: pass share 2nd, fewest balls lost, opponents' final-third entries 2nd-fewest, counter-press regains 2nd; the weak spots are slow, few settled entries and few regains. The leak is in the last yard. 41.4% of shots on target became goals (league average 27.1%); conceded goals beat expectation in the central box (+6.7) and from outside (+3.8), but not in the six-yard box. All four goalkeepers used conceded more than the placement expectation, and defenders block the third-fewest shots. By match status: level, 16 conceded from 16.3 expected; ahead, 15 from 5.9 — unlike Seongnam, who conceded what they allowed. Hence 14 draws (7.0 expected), seven after scoring first, and almost all the dropped points at home. Seongnam visit Cheongju next, in R28.",
      ko: "4월 18일 충북청주는 김해를 PK 제외 xG 2.67 : 0.55로 몰아붙이고 79분에 앞섰지만, 추가시간 득점 확률 27%짜리 슛에 동점골을 내줬다. 8경기 무승, 첫 승은 R15에야 나왔다. 26경기 실점 41골, 상대 기대득점은 30.0(+11.0, 2위 용인 +3.7). 내준 기대실점은 리그 6번째로 적고 PK는 한 번도 내주지 않았다. 국면은 버틴다 — 점유 2위, 볼 잃음 최소, 상대 파이널서드 도달 2번째로 적음, 역압박 탈환 2위. 약점은 느린 전진과 적은 탈취 정도다. 새는 곳은 골문 앞 마지막 한 칸이다. 유효슛의 41.4%가 골이 됐고(리그 평균 27.1%), 박스 중앙(+6.7)과 박스 밖(+3.8)에서 기대보다 많이 먹었다. 6야드는 아니다. 골키퍼 4명 모두 코스 기대보다 더 먹었고, 수비가 몸으로 막은 슛 비율은 3번째로 낮다. 스코어 상태로 보면 동점일 때는 기대만큼(16 vs 16.3), 앞설 때는 기대실점 5.9에 15골 — 내준 만큼 먹은 성남과 다르다. 그래서 무승부 14번(기대 7.0), 그중 7번이 먼저 넣고 비긴 경기이고 놓친 승점은 거의 홈에서 나왔다. 다음 상대가 그 성남이다.",
    },
    blurb: {
      en: "Second for possession, few chances allowed, and eleven goals more than expected conceded. Phase by phase the team holds up; the leak is in the last yard, and it turned wins into fourteen draws.",
      ko: "점유 2위, 내주는 기회는 적은데 실점은 기대보다 11골 많다. 국면은 버티고, 새는 곳은 골문 앞 마지막 한 칸 — 그 골들이 승리를 열네 번의 무승부로 바꿨다.",
    },
    stats: {
      en: [["+11.0", "goals conceded above expected, league worst"], ["52.9%", "shots on target saved, league lowest"], ["14", "draws, most in the league"]],
      ko: [["+11.0", "실점 − 기대실점, 리그 최대"], ["52.9%", "유효슛 막은 비율, 리그 최하위"], ["14", "무승부, 리그 최다"]],
    },
  },
  {
    slug: "seongnam",
    no: "22",
    publishedAt: "2026-10-07",
    competition: {
      en: "K League 2 2026 · Seongnam FC · 25 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 성남FC · 25경기 · 리그 212경기 비교",
    },
    title: {
      en: "The Moment They Lead",
      ko: "앞서는 순간",
    },
    sub: {
      en: "On 20 September Seongnam led Hwaseong for 84 minutes and were out-created 0.23 to 1.46 in open-play xG before a 95th-minute header made it 2-2. It was the eleventh time in thirteen leads that they conceded while ahead, the highest rate in the league; Suwon Samsung, top of the table, are at 32%. Seongnam are not a weak defensive side: at level, 61% of their minutes, they create 0.99 open-play xG per 90 and concede 0.66, the third-fewest in the league. The moment they lead, everything moves the same way: defensive actions 10.5 points deeper (league largest; next Gimpo 7.1), pass share down 13.7 points, their own xG 0.99 to 0.45 and the opponents' 0.66 to 1.11, both the biggest shifts in the league. From that deeper position opponents restart close to Seongnam's goal: attacks starting within 30 m rise from 8.1 to 13.1 per 90, corners double, and set pieces and penalties conceded while ahead are the league's most. Of the 13 goals conceded while leading, seven began within 30 m, five were headers, and seven came in the first 15 minutes after half-time; only four came from the 80th minute on. Before Kyungjun Jeon left on 4 August, Seongnam had 20 points from 26.1 expected (the pace of 8th place); in seven matches since, 11 points from 8.1, with performance worse (0.98 : 1.31) and leads still lost in five of six. Seven matches remain, starting at Chungbuk Cheongju, second in the league for conceding while ahead.",
      ko: "9월 20일, 성남은 화성을 84분 동안 앞섰지만 그동안 오픈플레이 xG 0.23 : 1.46으로 밀렸고 90+5분 헤더로 2-2가 됐다. 앞선 13경기 중 11번째 리드 중 실점, 리그에서 가장 높은 비율이다(선두 수원은 32%). 성남이 수비가 약한 팀은 아니다. 경기 시간의 61%인 동점일 때 오픈플레이 xG는 90분당 0.99를 만들고 0.66만 내준다(리그 3번째로 적음). 앞서는 순간 모든 것이 같은 방향으로 움직인다 — 수비 행동 위치 10.5 하락(리그 최대, 2위 김포 7.1), 패스 점유 13.7%p 하락, 자기 xG 0.99 → 0.45, 상대 xG 0.66 → 1.11, 둘 다 리그 최대 변화. 내려앉은 자리에서 상대는 성남 골문 가까이에서 공격을 다시 시작한다. 성남 진영 30m 안에서 시작한 상대 공격이 90분당 8.1 → 13.1번, 상대 코너킥은 두 배, 앞선 동안 내준 세트피스와 PK는 리그 최다다. 리드 중 실점 13골 중 7골이 30m 안에서 시작했고, 헤더 5골, 후반 시작 15분 안에 7골 — 후반 35분 이후는 4골뿐이다. 8월 4일 전경준 감독과 결별하기 전 성남은 기대승점 26.1(리그 8위 페이스)에서 승점 20을 땄다. 교체 뒤 7경기는 기대 8.1에서 11점 — 경기 내용은 오히려 0.98 : 1.31로 밀렸고 리드는 6경기 중 5경기에서 또 지키지 못했다. 남은 7경기의 첫 상대는 리드 중 실점 비율 리그 2위 충북청주다.",
    },
    blurb: {
      en: "Eleven of thirteen leads conceded in, the highest rate in the league. Top-half at level, Seongnam retreat deeper than anyone the moment they go ahead, and opponents restart in front of their goal.",
      ko: "앞선 13경기 중 11경기에서 리드 중 실점, 리그 최고 비율. 동점일 때 상위권인 팀이 앞서는 순간 리그에서 가장 깊이 내려앉고, 상대는 골문 앞에서 공격을 다시 시작한다.",
    },
    stats: {
      en: [["11 / 13", "leads conceded in, league highest"], ["−10.5", "defensive-action shift when ahead, deepest"], ["7", "of 13 conceded in first 15 min after half-time"]],
      ko: [["11 / 13", "리드 중 실점 경기, 리그 최고"], ["−10.5", "앞서면 수비 위치 변화, 리그 최대"], ["7", "리드 중 실점 13골 중 후반 첫 15분"]],
    },
  },
  {
    slug: "gyeongnam",
    no: "21",
    publishedAt: "2026-10-02",
    competition: {
      en: "K League 2 2026 · Gyeongnam FC · 25 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 경남FC · 25경기 · 리그 212경기 비교",
    },
    title: {
      en: "How Not to Lose",
      ko: "지지 않는 법",
    },
    sub: {
      en: "Six minutes into the 2026 season Gyeongnam FC's new goalkeeper Kihyun Lee was sent off for denying a goal-scoring opportunity, and they lost 1-4. With Bumsoo Lee in goal, R1-R14 went 4W 3D 6L. Since Kihyun Lee returned in R15: 4W 7D 1L. Strangely, the chances conceded rose — non-penalty xG against from 0.96 to 1.25 per match — while goals against fell from 21 to 9. Lee faced 45 shots on target and conceded 8 against a placement expectation of 13.1, second among the league's 20 keepers, though the share of opponents' shots from inside the box also fell. The team changed with him after a month-long break: possession 47% to 53%, fewer balls lost, more build-ups reaching the final third, at the price of more xG allowed within 10 seconds of losing the ball. Laying the match status of all 25 games over their phases answers whether these were 'matches they would have lost'. Up to R14 they conceded first in 7 of 13 and lost 6 of them; since R15, 4 of 12, rescuing three draws away. Time trailing fell from 34% to 12%, time level rose to 73% — and level, they are outplayed 0.62 : 0.95 in open-play xG per 90. Of 10 draws, 6 came after scoring first (2nd most in the league) and only 3 after falling behind; the record seven away 1-1s split four and three. By performance, though, they stopped losing the matches in which they were outplayed. Up front they have the league's lowest xG per shot and longest shots, yet score 5.4 above xG — the surplus inside the box and from penalties. Enough for a 1-1, not for a 2-1. Four of the last seven are away.",
      ko: "2026 개막전 6분, 경남FC의 새 골키퍼 이기현이 명백한 득점 기회 저지로 퇴장당했고 경남은 1-4로 졌다. 이범수가 지킨 R1–R14는 4승 3무 6패, 이기현이 돌아온 R15 이후는 4승 7무 1패. 이상하게도 내준 기회는 늘었다 — PK 제외 허용 xG 경기당 0.96 → 1.25 — 그런데 실점은 21 → 9골. 이기현은 유효슛 45개에 8실점, 코스 기대 13.1로 리그 골키퍼 20명 중 2위다(같은 시기 상대 슛의 박스 안 비중도 줄었다). 한 달 휴식기 뒤 팀도 변했다 — 점유 47 → 53%, 볼 잃음 감소, 빌드업의 파이널서드 도달 증가, 대신 뺏긴 뒤 10초 허용 xG 증가. 25경기의 스코어 흐름을 국면 위에 겹쳐 '질 경기를 비겼나'를 확인했다. R14까지 먼저 실점한 경기 13경기 중 7경기(그중 6패), R15 이후 12경기 중 4경기(원정 3무). 뒤진 시간은 34% → 12%, 동점 시간은 73% — 그리고 동점일 때 오픈플레이 xG는 90분당 0.62 : 0.95로 밀린다. 무승부 10번 중 먼저 넣고 비긴 경기가 6번(리그 2위), 먼저 먹고 따라붙은 경기는 3번 — 리그 최다 원정 1-1 일곱 번도 4대 3이다. 다만 경기력으로 보면 밀린 경기를 지지 않게 된 것은 분명하다. 공격은 슛 1개의 xG 최하위·슛 거리 2위인데 골은 xG보다 5.4골 많다(초과는 박스 안과 PK). 1-1에는 충분하고 2-1에는 부족하다. 남은 7경기 중 4경기가 원정이다.",
    },
    blurb: {
      en: "One defeat in 12 since their goalkeeper returned — with more chances conceded. Match status over phases shows what not losing really meant: falling behind less, and as many leads let go as defeats rescued.",
      ko: "골키퍼가 돌아온 뒤 12경기 1패 — 내준 기회는 오히려 늘었다. 스코어 흐름을 국면 위에 겹치면 '지지 않음'의 실체가 보인다: 덜 뒤지고, 건진 만큼 놓쳤다.",
    },
    stats: {
      en: [["1", "defeat in 12 since R15"], ["6 / 3", "draws after scoring first / after conceding first"], ["0.082", "xG per shot, lowest"]],
      ko: [["1", "R15 이후 12경기 패배"], ["6 / 3", "무승부: 먼저 넣고 / 먼저 먹고"], ["0.082", "슛 1개의 xG, 리그 최하위"]],
    },
  },
  {
    slug: "asan",
    no: "20",
    publishedAt: "2026-10-01",
    competition: {
      en: "K League 2 2026 · Chungnam Asan · 25 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 충남아산 · 25경기 · 리그 212경기 비교",
    },
    title: {
      en: "They Only Win at Home",
      ko: "집에서만 이긴다",
    },
    sub: {
      en: "Chungnam Asan took 25 points from 14 home matches (1.79 per match) and 9 from 11 away (0.82) — the largest home–away gap of the 17 clubs. Replaying every shot at its xG, they took 6.3 points more than expected at home and 4.7 fewer away. Yet non-penalty expected goal difference is −0.22 per match at home and +0.06 away: they are outplayed more at home, the mirror image of part 19's Gimpo. Broken down by phase, the split is about the ball. When they win it back, they are the league's most lethal side: regain-chain goals beat xG by 7.9 (1st), regain to first shot takes 26.8 seconds (fastest), and 12 goals came from middle-third regains (1st). When they have it, they get to the box (build-up to final third 4th, half-space entry share 1st) but only 44% of box entries end in a shot (17th), and settled attacks have produced 2 goals (17th), none away. At home they have less of the ball — 47%, 43% in André's eight home matches — score first in 9 of 14 and hold on; away they have 51%, score first once in 11 and chase. The coaching change sharpened this: under André (from R12) possession fell from 53% to 47%, pressing eased, the block dropped about 5 m and xG against fell from 1.46 to 1.03. The price at home: opponents' cross-assisted shots, 23 of them worth 4.7 xG, produced 12 goals — 75% of home open-play goals conceded, by far the league's largest excess (an outlier found among many cuts). In matches with under 50% possession they took 22 points (expected 17.2); with 50% or more, 12 (expected 15.2) — an interpretation, since score state drives possession too. Five of the last seven are away.",
      ko: "충남아산은 홈 14경기 승점 25(경기당 1.79), 원정 11경기 승점 9(0.82)로 홈·원정 승점 차가 17팀 중 가장 크다. 모든 슛을 xG대로 다시 차 보면 홈에서 기대보다 6.3점 더, 원정에서 4.7점 덜 가져갔다. 그런데 PK 제외 기대 득실차는 홈 −0.22, 원정 +0.06 — 홈에서 더 밀린다. 19편 김포의 거울이다. 국면별로 나누면 갈림길은 공이다. 공을 뺏은 순간의 충남아산은 리그에서 가장 치명적이다 — 탈취 체인 골이 xG보다 7.9골 많아 1위, 뺏은 뒤 첫 슛까지 26.8초로 가장 빠르고, 중앙 탈취에서만 12골(1위). 공을 쥐면 박스까지는 간다(빌드업→파이널서드 4위, 하프스페이스 진입 비중 1위). 하지만 박스에 들어간 공격의 44%만 슛으로 끝나(최하위) 지공 골은 시즌 2골(최하위), 원정 0골이다. 홈에서는 공을 덜 갖고(47%, 안드레 체제 홈 43%) 14경기 중 9번 먼저 넣고 지킨다. 원정에서는 51%를 쥐고 11경기 중 1번만 먼저 넣는다. 감독 교체가 이 모양을 굳혔다 — 안드레 체제(R12~) 점유 53% → 47%, 압박 완화, 수비 위치 약 5m 후퇴, 허용 xG 1.46 → 1.03. 홈의 대가는 크로스다. 크로스를 받아 쏜 상대 슛 23개(xG 4.7)에서 12골 — 홈 오픈플레이 실점의 75%, 리그에서 압도적으로 큰 초과(여러 지표를 훑다 찾은 이상치). 점유율 50% 미만 경기 승점 22(기대 17.2), 이상 경기 12(기대 15.2) — 스코어 상태가 점유율을 바꾸는 효과도 섞인 해석이다. 남은 7경기 중 5경기가 원정이다.",
    },
    blurb: {
      en: "The biggest home–away points gap in K League 2 — and better performances away. Chungnam Asan score when they win the ball back, not when they have it, and they give it away at home.",
      ko: "홈·원정 승점 차는 K리그2 최대, 경기력은 원정이 낫다. 충남아산은 공을 뺏었을 때 넣고, 쥐었을 때 넣지 못한다 — 그리고 홈에서 공을 더 내준다.",
    },
    stats: {
      en: [["1.79 / 0.82", "points per match, home / away"], ["+7.9", "regain-chain goals above xG, 1st"], ["2", "settled-attack goals, fewest"]],
      ko: [["1.79 / 0.82", "경기당 승점, 홈 / 원정"], ["+7.9", "탈취 체인 골 − xG, 리그 1위"], ["2", "지공 골, 리그 최하위"]],
    },
  },
  {
    slug: "gimpo",
    no: "19",
    publishedAt: "2026-09-29",
    competition: {
      en: "K League 2 2026 · Gimpo FC · 25 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 김포FC · 25경기 · 리그 212경기 비교",
    },
    title: {
      en: "Strongest at Home, Unable to Win There",
      ko: "집에서 가장 강하고, 집에서 이기지 못한다",
    },
    sub: {
      en: "Gimpo FC played their first 13 matches of 2026 away from home while the Solter Football Stadium pitch was re-turfed — 23 points, 1.8 above expectation — and came home in June fifth in the table. Since then they have taken 12 points from 12 matches. At home they play the best football in K League 2: non-penalty xG difference +0.61 per match and 1.78 expected points per match, both 1st. Yet home points per match are 1.10, 11th — 6.8 fewer than expected, and all of the season's shortfall. Four of five summer home matches ended 1-1 after Gimpo controlled them. Breaking it down shows where: Gimpo win the ball in midfield and attack within 15 seconds better than anyone (1st), and away that weapon carries 79% of their non-penalty xG; at home only 65%, and the settled attack must push into the central box, where 9.6 xG became 5 goals. At the other end Gimpo concede fewer central entries than any side, yet opponents' shots on target went in 7.1 more times than their placement in the goal suggests (2nd in the league), 5.1 of them at home. Goalkeepers are named, but placement cannot measure speed, distance or deflections, so no verdict on ability is given.",
      ko: "김포FC는 솔터축구장 잔디 전면 교체로 2026시즌 첫 13경기를 모두 원정에서 치렀고(승점 23, 기대보다 +1.8), 6월 5위로 집에 돌아왔다. 이후 12경기 승점 12. 홈에서 김포는 K리그2에서 가장 좋은 경기를 한다 — PK 제외 기대 득실차 경기당 +0.61, 기대승점 1.78 모두 1위. 그런데 홈 승점은 경기당 1.10으로 11위, 기대보다 6.8점 적고, 시즌 전체 부족분이 모두 여기서 나온다. 여름 홈 다섯 경기 중 네 번은 경기를 쥐고도 1-1이었다. 분해하면 자리가 보인다. 중앙에서 뺏어 15초 안에 끝내는 공격은 리그 1위이고, 원정에서는 PK 제외 xG의 79%를 이 무기가 만든다. 홈에서는 65% — 지공으로 박스 중앙까지 밀고 들어가야 하고, 그 자리에서 xG 9.6이 5골이 됐다. 반대편에서는 상대 중앙 진입을 리그에서 가장 적게 내주면서도, 상대 유효슛이 골문 코스로 본 기대보다 7.1골 더 들어갔다(리그 2위) — 그중 5.1골이 홈이다. 골키퍼는 실명으로 다루되, 코스만으로는 슛 속도·거리·굴절을 알 수 없어 능력 판정은 하지 않는다.",
    },
    blurb: {
      en: "The best home football in K League 2, and 11th for home points. Gimpo are not outplayed at home — the last cell in front of both goals goes wrong at once.",
      ko: "K리그2 최고의 홈 경기력, 홈 승점은 11위. 김포는 집에서 밀리지 않는다 — 양쪽 골문 앞 마지막 한 칸이 동시에 어긋난다.",
    },
    stats: {
      en: [["+0.61", "home non-penalty xG difference per match, 1st"], ["1.10", "home points per match, 11th"], ["−6.8", "home points below expected"]],
      ko: [["+0.61", "홈 PK 제외 기대 득실차(경기당), 1위"], ["1.10", "홈 경기당 승점, 11위"], ["−6.8", "홈 승점 − 기대승점"]],
    },
  },
  {
    slug: "busan",
    no: "18",
    publishedAt: "2026-09-28",
    competition: {
      en: "K League 2 2026 · Busan IPark · 26 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 부산아이파크 · 26경기 · 리그 212경기 비교",
    },
    title: {
      en: "Two Seasons in One",
      ko: "두 개의 시즌",
    },
    sub: {
      en: "Busan IPark were top of K League 2 in July and are sixth in September. The first half of the season (R1–R17) brought 36 points from 16 matches; the ten matches since have brought 5, with an eight-match winless run. Replaying every shot at its xG probability, the first half was worth 23.1 expected points — Busan beat that by 12.9, by far the most in the league (next best +4.3), a 0.3% outcome — and the scoring surplus was spread across five or more players rather than one finisher. In the second half the nine matches with event data were worth 11.2 and Busan took 5, almost entirely because they scored 6 goals from 11.4 xG. Performance did fall: non-penalty expected goal difference went from +0.30 to −0.19 per match, but that explains only about 12% of the drop in points. The clearest real change is the size of each attack: Busan got into the final third more often, yet xG per entry fell 35%, and open-play goals collapsed to 3 in nine matches. Time spent leading fell from 40% to 15%, and four matches in which they scored first yielded one point. Right-sided defender Jooseong Woo has not been in the squad since a half-time substitution in R16; the reason is not public. With him on the pitch Busan conceded 0.60 per 90, without him 1.13 — but the timing overlaps completely and the same split by Dongsu Lee gives the same picture, so no causal claim is made.",
      ko: "부산아이파크는 7월에 K리그2 선두였고 9월엔 6위다. 전반기(R1–R17) 16경기에서 승점 36, 이후 10경기에서 승점 5 — 사이에 8경기 무승이 있다. 모든 슛을 xG 확률대로 다시 차 보면 전반기 기대승점은 23.1이었다. 부산은 그보다 12.9점을 더 받았고(리그 압도적 1위, 2위 +4.3, 우연 확률 0.3%), 득점 초과는 해결사 한 명이 아니라 다섯 명 이상에게 흩어져 있었다. 후반기 이벤트가 있는 9경기의 기대승점은 11.2, 실제는 5 — 거의 전부가 xG 11.4에서 6골에 그친 득점 쪽이다. 경기력도 떨어졌다. PK 제외 기대 득실차는 경기당 +0.30 → −0.19. 그러나 승점 하락폭의 약 12%만 설명한다. 가장 뚜렷한 진짜 변화는 공격 하나의 크기다. 파이널서드에는 더 자주 들어갔는데 진입 한 번의 xG가 35% 줄었고, 오픈플레이 골은 9경기 3골로 무너졌다. 앞서는 시간은 40%에서 15%로 줄었고, 먼저 넣은 네 경기에서 승점 1만 남았다. 오른쪽 수비수 우주성은 R16 하프타임 교체 이후 명단에 없다(사유 미공개). 그가 뛸 때 실점은 90분당 0.60, 없을 때 1.13 — 하지만 시기가 완전히 겹치고 이동수로 나눠도 같은 그림이라 인과는 말하지 않는다.",
    },
    blurb: {
      en: "Top in July, sixth in September. One season split in two — about nine-tenths of the fall is luck turning, and one-tenth is real.",
      ko: "7월엔 선두, 9월엔 6위. 한 시즌이 둘로 갈라졌다 — 추락의 약 9할은 운이 돌아선 것, 1할이 진짜다.",
    },
    stats: {
      en: [["2.25 → 0.50", "points per match, first half → second half"], ["+12.9", "first-half points above expected, league 1st"], ["−35%", "xG per final-third entry, second half"]],
      ko: [["2.25 → 0.50", "경기당 승점, 전반기 → 후반기"], ["+12.9", "전반기 승점 − 기대승점, 리그 1위"], ["−35%", "파이널서드 진입 한 번의 xG, 후반기"]],
    },
  },
  {
    slug: "daegu",
    no: "17",
    publishedAt: "2026-09-28",
    competition: {
      en: "K League 2 2026 · Daegu FC · 26 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 대구FC · 26경기 · 리그 212경기 비교",
    },
    title: {
      en: "They Get In and Shoot — and So Does Everyone Else",
      ko: "들어가면 쏘고, 들어오면 맞는다",
    },
    sub: {
      en: "Daegu FC take more shots (14.3 per match) and create more xG (1.84) than anyone in K League 2, yet sit fourth: third on non-penalty expected goal difference (+0.43), with goals matching expectation. The reason is at both ends of the pitch. When Daegu reach the final third, 29.4% of those moves end in a shot (2nd, and 2nd–3rd wherever the line is drawn); when opponents get into Daegu’s third, 29.6% end in a shot — the league’s highest, 1st–2nd at every line. Daegu are the only club in the top two on both. They win the entrance (opponents reach their third the 5th-fewest times) and attack short and direct (1st for shots within 10 seconds of a regain, 2nd for crosses). By score state, they are hottest when ahead: 1st for xG created and for opponent 10-second counters, yet 3rd for points in matches they led. After the hour the match heats up: 25 goals after the 60th minute and 16 by substitutes, both 1st — Edgar scored 8 off the bench from 3.2 xG, 6 with his head, though Daegu create as much late on without him. Jaewon Hwang → Serafim is the top link into the final third, and Daegu rely on foreign players more than anyone relative to minutes (18.5% of minutes, 58.1% of non-penalty goals). Six hypotheses were tested and recorded along the way.",
      ko: "대구FC는 경기당 슛 14.3개·xG 1.84로 K리그2에서 가장 많이 쏘는데 4위다. PK 제외 기대 득실차는 +0.43으로 3위이고, 골은 기대대로 들어갔다. 이유는 경기장 양쪽에 있다. 대구가 파이널서드에 들어가면 29.4%가 슛으로 끝나고(2위, 기준선 세 곳 모두 2~3위), 상대가 대구 진영에 들어와도 29.6%가 슛으로 끝난다(리그 최고, 기준선 세 곳 모두 1~2위). 두 비율이 모두 상위 2위 안인 팀은 대구뿐이다. 입구에서는 이기고(허용 도달 5번째로 적음), 공격은 짧고 곧다(10초 내 슛 1위, 크로스 2위). 상태별로는 앞서 있을 때 가장 뜨겁다 — 만든 xG와 상대 10초 역습 모두 1위지만, 리드 경기 승점은 3위다. 60분이 지나면 더 뜨거워진다 — 61분 이후 25골, 교체 선수 16골 모두 1위. 에드가는 교체로만 8골(xG 3.2, 헤더 6)을 넣었지만, 기회의 양은 그가 없어도 같다. 황재원 → 세라핌이 파이널서드 진입 연결 1위이고, 출전 대비 외국인 의존도는 리그 1위다(출전 18.5%, PK 제외 골 58.1%). 가설 여섯 개를 검정해 기록으로 남겼다.",
    },
    blurb: {
      en: "When Daegu get in, they shoot; when opponents get in, so do they — the only club near the top on both rates. Hottest when ahead, hotter still after the hour.",
      ko: "대구가 들어가면 쏘고, 상대가 들어와도 쏜다 — 두 비율이 모두 최상위인 팀은 대구뿐이다. 앞서 있을 때, 그리고 60분 이후 가장 뜨겁다.",
    },
    stats: {
      en: [["29.4% / 29.6%", "final-third entries ending in a shot — Daegu 2nd, opponents league highest"], ["25", "goals after the 60th minute, league 1st"], ["8 from 3.2 xG", "Edgar, all off the bench"]],
      ko: [["29.4% / 29.6%", "파이널서드 도달 후 슛 전환 — 대구 2위, 상대 리그 최고"], ["25골", "61분 이후 득점, 리그 1위"], ["xG 3.2 → 8골", "에드가, 전부 교체 출전"]],
    },
  },
  {
    slug: "seoule",
    no: "16",
    publishedAt: "2026-09-25",
    competition: {
      en: "K League 2 2026 · Seoul E-Land · 26 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 서울 이랜드 · 26경기 · 리그 212경기 비교",
    },
    title: {
      en: "They Get In, but They Cannot Shoot",
      ko: "닿아도, 쏘지 못한다",
    },
    sub: {
      en: "Seoul E-Land are second in K League 2 on non-penalty expected goal difference (+0.47 per match), and their goals and goals conceded match expectation in every score state. Opponents who reach their final third end the move with a shot 22.3% of the time — the league’s lowest, and the lowest wherever the final third is drawn. At the other end they are the best at getting out of their own third (67.2% of build-ups reach midfield) while ranking 16th for the share of passes that go forward, and they win the ball further up the pitch than anyone. By score state: level, they create the most; behind, a leading opponent reaches the final third less than against anyone and Seoul E-Land score set pieces at the league’s highest rate; ahead, they become ordinary — 12 of 30 goals conceded came while leading, when opponent ten-second counters jump to fourth. The route runs through Changhwan Park, Inpyo Oh and Euller. Minutes with only top scorer Jaeyong Bak up front show an xG difference of +0.18 per 90, against +1.12 with only Hyun Kim — non-overlapping intervals, not causal. Foreign players’ share of chance creation is 16th, but of passes into the final third 3rd. They rotate more than any other club. Five hypotheses were rejected along the way, all mine.",
      ko: "서울 이랜드의 PK 제외 기대 득실차는 경기당 +0.47로 K리그2 2위이고, 득·실점은 모든 스코어 상태에서 기대대로 나왔다. 상대가 서울 이랜드의 파이널서드에 닿았을 때 슛으로 끝내는 비율은 22.3%로 리그 최저이고, 파이널서드를 어디에 그어도 최저다. 반대편에서는 자기 진영을 빠져나가는 비율이 1위(67.2%)인데 앞으로 가는 패스 비중은 16위이고, 리그에서 가장 높은 곳에서 공을 뺏는다. 상태별로는 동점에서 가장 많이 만들고, 뒤지면 앞선 상대가 리그에서 가장 못 들어오며 세트피스 득점은 1위다. 앞서면 평범해진다 — 30실점 중 12골이 리드 중이고, 그때만 상대 10초 역습이 4위로 튄다. 통로는 박창환·오인표·에울레르. 득점 1위 박재용만 뛴 시간의 xG 득실차는 90분당 +0.18, 김현만 뛴 시간은 +1.12다(구간 비중첩, 인과 아님). 외국인은 기회 생산 몫 16위, 파이널서드 진입 패스 몫 3위. 리그에서 가장 많이 로테이션한다. 가설 다섯 개가 기각됐고 전부 내 것이다.",
    },
    blurb: {
      en: "Opponents reach Seoul E-Land’s final third and finish with a shot less often than against anyone. Nobody gets out of their own third better — and they are most ordinary when ahead.",
      ko: "상대는 닿아도 리그에서 가장 못 쏘고, 서울 이랜드는 가장 잘 올라간다. 약한 순간은 앞서 있을 때다.",
    },
    stats: {
      en: [["22.3%", "opponent final-third entries ending in a shot, league lowest"], ["67.2%", "build-ups reaching midfield, league 1st"], ["+0.18 vs +1.12", "xG diff./90, only Bak vs only Kim up front"]],
      ko: [["22.3%", "상대 파이널서드 도달 후 슛 전환, 리그 최저"], ["67.2%", "빌드업 → 중앙 도달, 리그 1위"], ["+0.18 vs +1.12", "박재용만 vs 김현만 뛴 시간의 xG 득실차/90"]],
    },
  },
  {
    slug: "suwonfc",
    no: "15",
    publishedAt: "2026-09-24",
    competition: {
      en: "K League 2 2026 · Suwon FC · 25 matches, 212-match league pool",
      ko: "하나은행 K리그2 2026 · 수원FC · 25경기 · 리그 212경기 비교",
    },
    title: {
      en: "They Reach Less, and Shoot the Most",
      ko: "적게 닿고, 가장 자주 쏜다",
    },
    sub: {
      en: "Suwon FC have scored 50 goals, the most in K League 2, but on non-penalty expected goal difference they are fourth (+0.41 per match) and 5.3 points above simulated expected points. Build-up, progression and final-third entries are all below the league average — entries rank 13th of 17. What happens next is different: 30.6% of their entries end in a shot, first in the league, and first again whether the final third starts at x 60, 66.7 or 75. The defence is a mirror: opponents reach their third more often (31.9 to 28.9 per 90), yet non-penalty xG runs 1.43 to 1.01 in Suwon FC’s favour. Their ten-second transitions are the league’s sharpest (P = 0.012), but goals from regains sit below the league average share. By score state: level is where the formula is clearest; ahead they allow the fewest open-play chances in the league; behind, entries and regains fall to the bottom and penalties and set pieces carry them — set pieces went 8 goals from 3.44 xG at one end and 6 from 2.57 at the other, both the league’s biggest excess. Unbeaten in 13 since R14, with entries unchanged and entry-to-shot up from 24.6% to 36.5%. Five hypotheses were rejected or revised along the way, all mine.",
      ko: "수원FC는 50골로 K리그2 최다 득점이지만 PK 제외 기대 득실차는 경기당 +0.41로 4위, 기대승점보다 5.3점 많다. 빌드업·전진·파이널서드 도달 모두 리그 평균 아래이고 도달은 17팀 중 13위다. 차이는 그다음에 있다. 도달의 30.6%가 슛으로 끝나 리그 1위이고, 파이널서드 기준선을 x 60·66.7·75 어디에 그어도 1위다. 수비는 거울상이다 — 상대 도달은 90분당 31.9 대 28.9로 더 많은데 PK 제외 xG는 1.43 대 1.01로 수원FC가 앞선다. 탈취 후 10초 전환은 리그에서 가장 날카롭지만(P=0.012) 탈취 시작 골 비중은 리그 평균 아래다. 상태별로는 동점에서 공식이 가장 선명하고, 앞서면 리그에서 가장 적게 내준다. 뒤지면 도달과 탈취가 최하위로 떨어지고 PK와 세트피스가 버틴다 — 세트피스는 득점 8골(xG 3.44)·실점 6골(xGA 2.57)로 양쪽 모두 리그 최대 초과다. R14 이후 13경기 무패, 도달은 그대로이고 도달 후 슛이 24.6%에서 36.5%로 올랐다. 가설 다섯 개가 기각·수정됐고 전부 내 것이다.",
    },
    blurb: {
      en: "The most goals in K League 2 from the 13th-most final-third entries. Once in, nobody shoots more often — and ahead, nobody allows less.",
      ko: "파이널서드 도달 13위로 K리그2 최다 득점. 닿으면 가장 자주 쏘고, 앞서면 가장 적게 내준다.",
    },
    stats: {
      en: [["30.6%", "final-third entries ending in a shot, league 1st"], ["13th", "final-third entries per 90, of 17"], ["0.65", "open-play xG allowed per 90 when leading, league lowest"]],
      ko: [["30.6%", "파이널서드 도달 후 슛 전환, 리그 1위"], ["13위", "90분당 파이널서드 도달, 17팀 중"], ["0.65", "리드 중 허용 오픈플레이 xG/90, 리그 최소"]],
    },
  },
  {
    slug: "incheon",
    no: "14",
    publishedAt: "2026-09-23",
    competition: {
      en: "K League 1 2026 · Incheon United · 29 matches, 168-match league pool",
      ko: "하나은행 K리그1 2026 · 인천유나이티드 · 29경기 · 리그 168경기 비교",
    },
    title: {
      en: "They Give Away the Least, and Concede More",
      ko: "가장 적게 내주고, 더 많이 먹었다",
    },
    sub: {
      en: "Put all 168 league matches on one scale and Incheon rate second on expected goal difference (+0.39 per match), behind only Seoul — yet they sit seventh. Being 5.8 points short of simulated expected points is within the range of luck (P = 0.19); Pohang, Gimcheon and Daejeon are in the same place. The defence is the best in the league at suppression: 0.68 open-play xG allowed per 90, the lowest, along with the lowest xG allowed per final-third chain and after losing the ball. Yet a league-adjusted model says they conceded 6.9 goals too many, second only to Gwangju, and 6.4 survive even after adjusting for whether a defender reached the shooter (P = 0.083). The excess sits in one place: 147 unchallenged shots produced 22 goals against an expected 15.2, while 113 challenged shots produced 7 against 7.4. They did not allow more of them — a correction to my own first reading — those shots simply went in more often, clustered in the fifteen seconds after an opponent regain. The attack reaches the final third often and ends there in a shot less often than anyone; without penalties (8 won, a league high) it is ninth. Mugosa matters for finishing, not creation. Five hypotheses were rejected along the way, all mine.",
      ko: "리그 168경기를 한 잣대에 놓으면 인천의 경기당 기대 득실차는 +0.39로 서울 다음 2위다. 순위는 7위다. 기대승점보다 5.8점 모자란 것은 운의 범위다(P=0.19) — 포항·김천·대전도 같은 자리에 있다. 수비 억제는 리그 최고다. 오픈플레이 허용 xG/90 0.68로 최소이고, 파이널서드 체인당 허용 xG와 볼 상실 직후 허용 xG도 최소다. 그런데 리그 보정 모델로는 6.9골을 더 먹었고(광주 다음 2위), 슈터에게 수비가 붙었는지까지 보정해도 6.4골이 남는다(P=0.083). 초과는 한곳에 있다. 붙지 않은 슛 147개에서 22실점(기대 15.2), 붙은 슛 113개에서 7실점(기대 7.4). 더 많이 내준 게 아니라 — 첫 해석을 정정했다 — 그 슛이 더 자주 들어갔고, 상대가 공을 뺏은 직후 15초에 몰려 있다. 공격은 파이널서드까지 자주 가지만 거기서 슛으로 끝나는 비율이 리그 최저이고, PK(8개, 최다)를 빼면 9위다. 무고사 의존은 기회가 아니라 마무리 의존이다. 가설 다섯 개가 기각됐고 전부 내 것이다.",
    },
    blurb: {
      en: "The fewest chances allowed in the league, second on expected goal difference, seventh in the table. The excess goals all came from shots nobody got to — not more of them, just more of them going in.",
      ko: "리그에서 가장 적게 내주고, 기대 득실차 2위, 순위 7위. 초과 실점은 전부 아무도 붙지 않은 슛에서 나왔다 — 더 많이 내준 게 아니라 더 자주 들어갔다.",
    },
    stats: {
      en: [["0.68", "open-play xG allowed per 90, league lowest"], ["+6.9", "goals conceded above league-adjusted expectation"], ["15.2 → 22", "unchallenged shots, expected vs actual goals"]],
      ko: [["0.68", "오픈플레이 허용 xG/90, 리그 최소"], ["+6.9", "리그 보정 기대 대비 초과 실점"], ["15.2 → 22", "붙지 않은 슛의 기대 대 실제 실점"]],
    },
  },
  {
    slug: "bucheon",
    no: "13",
    publishedAt: "2026-09-21",
    competition: {
      en: "K League 1 2026 · Bucheon FC 1995 · 29 matches, 39,033 events",
      ko: "하나은행 K리그1 2026 · 부천FC · 29경기 · 이벤트 39,033건",
    },
    title: {
      en: "Once Caught, Never Ahead Again",
      ko: "한 번 따라잡히면 다시 앞서지 못했다",
    },
    sub: {
      en: "Bucheon took the lead in 14 of their 29 matches, and seven of those leads were wiped out. Not once did they go back in front afterwards — 0 wins, 5 draws, 2 defeats, 16 points gone — and the only comeback win of the season came on the opening day. The table flatters them: expected goal difference is −18.3 against an actual −7, and the 11.5-goal defensive overperformance does not belong to the goalkeepers (save rates 70.1% and 72.2%) or to the structure (Anyang, parsed through the same pipeline, suppress shots as well and finish −3.3). A 200,000-run simulation is narrowly significant on 28 matches, but the portal is missing the 0–5 defeat at Daejeon; restore it and p rises to 0.11. The attack shoots well once it arrives — 13.21 shots per 100 final-third passes, best of four groups — but arrives 22.2 times a match against 33.2, and half the entry gap is one cell: 33.8 mid-range forward passes a match against 63.5. The centre was never closed. A short pass into it succeeds 78.0% of the time against 79.7%, yet only 17.2% of central entries use it; long balls and free kicks, completing 19% and 18%, fill the rest. Leaning left costs nothing — wide conversion is higher than the opposition’s — and the whole xG-per-shot gap sits after recoveries, taken from further out (0.0848 against 0.1182). Level, they are outplayed two to one on xG. Five hypotheses were rejected along the way, all mine, including a baseline error I corrected in the text.",
      ko: "부천은 29경기 중 14경기에서 리드를 잡았고, 그중 7경기에서 리드가 지워졌다. 지워진 뒤 다시 앞선 경기는 한 번도 없다 — 0승 5무 2패, 승점 16점이 사라졌고, 시즌 유일한 역전승은 개막전이다. 순위표는 이 팀을 실제보다 좋게 보여준다. 기대 득실차 −18.3, 실제 −7. 수비 초과 11.5골은 골키퍼(선방률 70.1%·72.2%)의 것도, 구조의 것도 아니다 — 같은 파이프라인으로 파싱한 안양은 비슷한 억제력으로 −3.3이다. 20만 번 시뮬레이션은 28경기에서 아슬아슬하게 유의하지만, 포털에 0-5 대전전이 빠져 있고 이를 되돌리면 p=0.11이다. 공격은 도착하면 잘 쏜다 — 공격진영 패스 100회당 13.21개, 네 집단 최고. 그러나 도착이 경기당 22.2회 대 33.2회이고, 진입 격차의 절반이 중거리 전진 패스 한 칸이다(경기당 33.8 대 63.5). 중앙은 막혀 있지 않았다. 숏패스로 넣으면 78.0%로 상대(79.7%)와 같은데, 중앙 진입의 17.2%만 이 방법이고 나머지를 성공률 19%·18%의 롱패스와 프리킥이 채운다. 왼쪽 편중은 손해가 아니고, 슛당 xG 격차는 전부 회수 뒤 멀리서 쏘는 한 칸이다(0.0848 대 0.1182). 동점 상태에서는 xG가 두 배로 밀린다. 가설 다섯 개가 기각됐고 전부 내 것이다 — 본문에서 정정한 기준선 오류 하나를 포함해.",
    },
    blurb: {
      en: "Fourteen leads, seven wiped out, none regained. The table flatters them by 11 goals, the centre was never closed — short passes into it work as well as anyone’s — and Bucheon simply rarely play them.",
      ko: "리드 14번, 그중 7번이 지워졌고 되찾은 적이 없다. 순위표는 11골만큼 이 팀을 좋게 보여주고, 중앙은 막혀 있지 않았다 — 숏패스로 넣으면 상대만큼 통하는데, 부천은 그 방법을 거의 쓰지 않는다.",
    },
    stats: {
      en: [["14 → 7 → 0", "leads taken, wiped out, regained"], ["−18.3 : −7", "expected and actual goal difference"], ["78.0% : 79.7%", "short passes into the centre, completed"]],
      ko: [["14 → 7 → 0", "잡은 리드 · 지워진 리드 · 되찾은 리드"], ["−18.3 : −7", "기대 득실차와 실제 득실차"], ["78.0% : 79.7%", "중앙 숏패스 진입 성공률"]],
    },
  },
  {
    slug: "anyang",
    no: "12",
    publishedAt: "2026-09-19",
    competition: {
      en: "K League 1 2026 · FC Anyang · 29 matches, 41,111 events",
      ko: "하나은행 K리그1 2026 · 안양FC · 29경기 · 이벤트 41,111건",
    },
    title: {
      en: "Where the Ball Stops",
      ko: "공은 어디서 멈추는가",
    },
    sub: {
      en: "Anyang have scored 36 and conceded 46 in 29 matches, and the −10 is almost exactly what their chances say it should be: −9.8 on expected goals. Neither luck nor finishing explains it, and effectively all of it was created in open play — the set-piece ledger is level, 7 to 6. The shot count is 281 to 391, but change the denominator and it reverses: per 100 passes made in the final third Anyang take 11.27 shots against 10.45, with a marginally higher xG per shot. The deficit is territory, not execution. Split into eight phases, it has a precise address. Build-up is level with the opposition (80.4% against 80.0% completion, 22.6% against 22.8% own-third exits) and losing the ball is close to harmless (30 of 2,421 turnovers led to a shot within 15 seconds). The gap opens in phase 2: 11.0% of middle-third passes reach the final third against 12.6%, and 11.3% return to their own third against 8.5% — a pattern that holds under alternative zone boundaries. It compounds in phase 3, where entries fall to 23.9 per match against 32.5, 74% of the opposition rate. The cause is not the defenders, who match their opponents for wide attacking touches (10.3% against 10.6%), but the central midfielders: only Matheus clears 10%, at 21.6%, against 5.1%, 8.3% and 3.1% for the other three. Up front the fixable point is his distribution — passes played forward convert to a shot 32.4% of the time against 6.6% backward (z = 3.31, p = 0.0009) — yet his most-used outlet is the one returning 7.4%. Downstream, corners run 90 to 147 and only 31% of first contacts at their own corners are won, because no registered forward reaches 185cm; the 189cm striker signed in January specifically for aerial presence played 860 minutes, was on the pitch for 29% of the team’s corners, and did not appear after round 23. Six hypotheses were rejected or downgraded along the way, five of them mine, including a sample-size bias that had made the front line look more patterned than this data can establish. Four matches close it out, picked by number rather than impression.",
      ko: "안양FC는 29경기에서 36골을 넣고 46골을 내줬다. 득실차 −10은 기대 득실차 −9.8과 거의 같다. 운으로도 마무리로도 설명되지 않고, 그 전부가 사실상 오픈플레이에서 생겼다 — 세트피스 득실은 7 대 6으로 균형이다. 슛은 281 대 391로 밀리는데 분모를 바꾸면 뒤집힌다. 공격진영 패스 100회당 슛이 11.27 대 10.45이고, 슛당 xG도 약간 높다. 부족한 것은 마무리가 아니라 영토다. 여덟 국면으로 쪼개면 주소가 분명해진다. 빌드업은 상대와 차이가 없고(패스 성공률 80.4% 대 80.0%, 자기진영 탈출률 22.6% 대 22.8%), 공을 잃어도 위험으로 이어지지 않는다(상실 2,421회 중 15초 내 피슛 30회). 격차는 국면 2에서 열린다 — 중앙3 패스의 11.0%가 공격3에 닿고 상대는 12.6%, 자기 진영으로 되돌리는 비율은 11.3% 대 8.5%다. 경계값을 30/70이나 35/65로 바꿔도 유지되는 수치다. 그리고 국면 3에서 누적된다. 경기당 진입이 23.9 대 32.5로 상대의 74% 수준이다. 원인은 수비수가 아니다 — 공격진영 측면 터치 비중이 10.3% 대 10.6%로 상대와 같다. 중앙 미드필더 쪽이다. 10%를 넘는 선수가 마테우스(21.6%) 하나이고 나머지 셋은 5.1% · 8.3% · 3.1%다. 앞선에서 고칠 수 있는 지점은 그의 출구 배분이다. 전방으로 나간 패스는 32.4%가 슛으로 이어지고 후방은 6.6%인데(z=3.31, p=0.0009), 정작 최다 출구는 7.4%짜리다. 그 아래로는 코너가 90 대 147이고, 자기 코너 첫 접촉을 31%밖에 못 딴다. 185cm 이상 등록 공격수가 한 명도 없기 때문이다. 제공권을 보고 1월에 데려온 189cm 스트라이커는 860분을 뛰었고, 자기 팀 코너의 29%에만 그라운드에 있었으며, 23라운드 이후 나오지 않았다. 그 과정에서 가설 여섯 개를 기각하거나 판정 불가로 내렸다. 그중 다섯 개가 내가 세운 것이고, 앞선이 실제보다 더 정형화돼 보이게 만들었던 표본 크기 편향도 거기 들어 있다. 마지막은 인상이 아니라 수치로 고른 네 경기다.",
    },
    blurb: {
      en: "Expected difference −9.8, actual −10. Once in the final third they shoot more than the opposition — what is missing is how often they arrive, and it starts in one phase.",
      ko: "기대 득실차 −9.8, 실제 −10. 공격진영에 도착하면 오히려 상대보다 더 자주 쏜다 — 부족한 것은 도착 빈도이고, 그것은 한 국면에서 시작된다.",
    },
    stats: {
      en: [["−9.8 : −10", "expected and actual goal difference"], ["11.27 : 10.45", "shots per 100 final-third passes"], ["11.0% : 12.6%", "middle third into the final third"], ["0", "registered forwards at 185cm or above"]],
      ko: [["−9.8 : −10", "기대 득실차와 실제 득실차"], ["11.27 : 10.45", "공격진영 패스 100회당 슛"], ["11.0% : 12.6%", "중앙3 → 공격3 전달률"], ["0", "185cm 이상 등록 공격수"]],
    },
  },
  {
    slug: "gimcheon",
    no: "11",
    publishedAt: "2026-09-17",
    competition: {
      en: "K League 1 2026 · Gimcheon Sangmu · 29 matches, 41,879 events",
      ko: "하나은행 K리그1 2026 · 김천상무 · 29경기 · 이벤트 41,879건",
    },
    title: {
      en: "Lost on Dead Balls",
      ko: "멈춘 공에서 잃었다",
    },
    sub: {
      en: "Eighteen draws in 29 matches, six clear of any other club in the division, and fifteen of them finished 1\u20131 or 0\u20130. The team was not hanging on \u2014 it was ahead: twelve conceded goals erased a lead, and the ten matches that followed cost 21 points. Hold those and the season reads 51 points, second place. Split the \u22128 goal difference by phase and it stops looking like an eleventh-placed side. Open play is 26:24, a positive record. Set pieces are 2:12. The whole of the deficit is the dead ball. Cut by score state and the defence is five goals to the good over the season \u2014 and surrenders all of it in one state: while leading, 7.73 goals were expected and 14 arrived (Poisson p = 0.027), nine of the fourteen aerial, and the conceded shots were worse chances than average rather than better. Four explanations were then removed. The club cannot sign a foreign target man, and the mechanism behind that is real \u2014 42% of the league\u2019s tall forwards are foreign, the domestic pool of 188cm regulars is one player, and the dependence ran 47 to 82 percent in two seasons \u2014 but it does not apply here: Gimcheon is third in the league for minutes given to forwards of 185cm or more, with none of them foreign, and tall-forward inventory does not predict corner goals at all (r = \u22120.19). Squad rotation does not survive either; 42 players measured against themselves at both clubs give +0.60 points and t = 0.89. Nor does sitting deep \u2014 the block moves one metre. Nor did my own right-side cross finding, which dissolved when the phases were separated. What is left is the delivery: 56% of corners into the centre of the six-yard area, first contact lost 53% of the time, and a 192cm forward on the pitch for 31% of his own team\u2019s corners.",
      ko: "29경기에 무승부 18번. 2위 구단보다 여섯 경기 많고, 그중 15번이 1\u20131 또는 0\u20130이었다. 버틴 게 아니라 앞서 있었다 \u2014 리드를 지운 실점이 12건이고, 그중 끝내 못 이긴 10경기에서 승점 21점을 흘렸다. 그 열 경기를 지켰다면 51점, 2위다. 득실차 \u22128을 국면으로 쪼개면 리그 11위 팀의 숫자가 아니다. 오픈플레이는 26:24으로 오히려 플러스이고, 세트피스가 2:12이다. 마이너스 전부가 정지 상황이다. 스코어 상태로 자르면 시즌 전체로는 기대실점 대비 5골을 벌었는데, 그 이득을 한 상태에서 전부 토해낸다. 리드 중 기대 7.73에 실제 14(포아송 p=0.027), 14건 중 9건이 공중볼이고, 들어간 슛은 평균보다 오히려 나쁜 기회였다. 그다음 네 가지 설명을 덜어냈다. 외국인 타겟맨을 못 데려오는 것은 사실이고 그 메커니즘도 실재한다 \u2014 리그 장신 공격수의 42%가 외국인, 188cm 이상 국내 주전은 한 명, 의존도는 두 시즌 만에 47\u219282% \u2014 그런데 김천에는 적용되지 않는다. 185cm 이상 공격수 출전시간 비중이 리그 3위인데 외국인은 0명이고, 장신 공격수 보유 수는 코너 득점을 전혀 예측하지 못한다(r=\u22120.19). 선수단 회전도 기각된다. 양쪽 구단에서 모두 뛴 42명을 자기 자신과 비교하면 +0.60%p, t=0.89다. 내려앉기도 아니다 \u2014 블록은 1미터 움직인다. 내가 낸 오른쪽 크로스 발견도 국면을 갈라내자 사라졌다. 남는 것은 배달이다. 코너의 56%가 골에어리어 중앙으로 가고, 첫 접촉의 53%를 잃으며, 192cm 공격수는 자기 팀 코너의 31%에만 그라운드에 있었다.",
    },
    blurb: {
      en: "Open play 26:24, set pieces 2:12 \u2014 the whole of the \u22128 is the dead ball. Four explanations for it die under testing, including one of my own.",
      ko: "오픈플레이 26:24, 세트피스 2:12 \u2014 \u22128의 전부가 정지 상황이다. 그에 대한 설명 네 가지가 검정에서 죽는다. 내가 낸 것 하나를 포함해서.",
    },
    stats: {
      en: [["2 : 12", "set-piece goals, scored to conceded"], ["p = 0.027", "conceded above expectation while leading"], ["r = \u22120.19", "tall forwards against corner goals, 12 clubs"], ["31%", "of its own corners with the 192cm forward on"]],
      ko: [["2 : 12", "세트피스 득실"], ["p = 0.027", "리드 국면 기대 대비 실점"], ["r = \u22120.19", "장신 공격수 보유와 코너 득점, 12개 구단"], ["31%", "192cm 공격수의 자기 팀 코너 출전율"]],
    },
  },
  {
    slug: "gimcheon-club",
    no: "10",
    publishedAt: "2026-09-17",
    competition: {
      en: "K League 1 2026 · Gimcheon Sangmu · the institution",
      ko: "하나은행 K리그1 2026 · 김천상무 · 제도",
    },
    title: {
      en: "A Football Club That Is Also an Army Unit",
      ko: "축구 구단이면서 군부대인 팀",
    },
    sub: {
      en: "Before the data, the constraints \u2014 because almost none of them are guessable from outside Korea, and all of them change which questions about this team are fair to ask. Gimcheon Sangmu is a unit of the Armed Forces Athletic Corps that plays in the top division. Its players did not sign for the club and the club did not scout them: they applied to the Ministry of National Defense and were selected by a military board, on paper, twice a year, against positional quotas \u2014 so a player in excellent form can be rejected because the unit already has enough in his position. The head coach cannot build a squad. He receives one. When Sangmu selects a player no club can block it; there is no fee, no negotiation and no refusal, and the only party who can say no is the player, whose alternative is eighteen months in a line unit with no football at all. The squad turns over on enlistment and discharge dates the transfer window does not know about: ten days after the summer registration period closed in 2026, three regulars played their last match, including a goalkeeper who had started 25 of the previous 26 rounds. A professional contract is suspended for the duration, not paid out. Pay is the conscript scale \u2014 $545 a month as a private, $1,091 as a sergeant \u2014 against a K League 1 domestic average thirteen times higher, and the league\u2019s own salary disclosure covers eleven of twelve clubs because this one has no salaries to disclose. The club is required to change host city about every decade, which is why the city is a prefix and Sangmu is the club. The piece also sets out why nobody refuses: Korea is under an armistice rather than a peace treaty, conscription is universal, and the two men who tried something else \u2014 Suk Hyun-jun, six seasons gone to a travel permission he let expire, and Jang Hyun-soo, an international career ended by 196 hours of falsified paperwork against a state penalty of five days \u2014 are what the exit looks like.",
      ko: "데이터에 앞서 제약 조건을 정리한다. 이 조건들이 2편의 모든 숫자에 대한 해석을 바꾸기 때문이다. 김천상무는 K리그1에서 뛰는 국군체육부대다. 선수는 구단과 계약하지 않았고 구단이 스카우트하지도 않았다. 국방부에 지원해 군 전형을 통과했고, 그 선발은 서류로, 연 2회, 포지션 정원에 맞춰 이뤄진다 \u2014 컨디션이 좋아도 해당 포지션이 찼으면 떨어진다. 감독은 선수단을 구성하지 않는다. 배정받는다. 상무가 선발하면 어떤 구단도 막을 수 없고 이적료도 협상도 거부권도 없다. 거절할 수 있는 유일한 당사자는 선수 본인인데, 그 대가는 축구 없는 18개월이다. 선수단은 이적시장이 모르는 입대일과 전역일에 교체된다. 2026년 여름 등록기간이 닫힌 지 열흘 뒤, 직전 26라운드 중 25경기를 선발로 뛴 골키퍼를 포함해 주전 3명이 마지막 경기를 뛰었다. 프로 계약은 그 기간 동안 정산되는 것이 아니라 정지된다. 보수는 병 봉급이고 \u2014 이등병 75만 원, 병장 150만 원 \u2014 K리그1 국내 평균의 13분의 1이다. 연맹의 구단별 연봉 공시가 12개 구단 중 11개만 다루는 이유도 같다. 공시할 연봉이 없다. 연고지는 약 10년마다 바뀌어야 하고, 그래서 도시 이름은 접두어이고 상무가 구단이다. 아무도 거절하지 않는 이유도 함께 다룬다. 한국은 종전이 아니라 휴전 상태이고 병역은 보편 의무이며, 다른 길을 시도한 두 사람 \u2014 만료되도록 둔 국외여행허가에 여섯 시즌을 쓴 석현준, 국가 처분은 복무 5일 연장이었는데 196시간의 허위 서류로 대표팀 커리어가 끝난 장현수 \u2014 이 그 출구의 모습이다.",
    },
    blurb: {
      en: "A squad picked by a military board, on a private soldier\u2019s wage, turning over on dates the transfer window does not know about. The constraints, before the data.",
      ko: "군이 선발하고, 병 봉급을 받고, 이적시장이 모르는 날짜에 교체되는 선수단. 데이터에 앞서, 그 제약 조건들.",
    },
    stats: {
      en: [["0", "foreign players, every season since 2022"], ["0", "transfers in or out, ever"], ["$545", "monthly pay as a private, 2026"], ["3", "host cities since 2003, a fourth being decided"]],
      ko: [["0", "외국인 선수, 2022년 이후 매 시즌"], ["0", "영입과 방출, 제도상 불가"], ["75만원", "이등병 월 봉급, 2026년"], ["3", "2003년 이후 연고지, 네 번째는 논의 중"]],
    },
  },
  {
    slug: "gimcheon-scouting",
    no: "—",
    publishedAt: "2026-09-17",
    companion: { en: "COMPANION REPORT", ko: "동반 리포트" },
    competition: {
      en: "K League 1 2026 · Gimcheon Sangmu · written from the opposition's side",
      ko: "하나은행 K리그1 2026 · 김천상무 · 상대팀 관점",
    },
    title: {
      en: "How to Beat Gimcheon Sangmu",
      ko: "김천상무를 어떻게 이기나",
    },
    sub: {
      en: "The same 29 matches, rewritten as the document an opposing analyst hands his head coach. Five ways in, ordered by how strongly the data supports them. First: let them score. Gimcheon concede 2.58 per 90 while leading against 1.42 expected (Poisson p = 0.027) and are below expectation in every other state \u2014 so the shape that favours you is the one where they lead and you chase. Second: manufacture dead balls, because the whole of their \u22128 is stationary play (set pieces 2:12, open play 26:24) and seven of eight set-piece goals were finished within three seconds. Third: make contact in the box \u2014 six penalties conceded, none won, the worst differential in the league, four of the six in added time. Fourth: deliver away from Lee Jung-taek and Byun Jun-soo, the two busiest centre-backs in the air; Kim Hyun-woo and Lee Kang-hyun are at 65% on small samples and the other regulars are at 50% or below, including the 186cm forward who plays the most minutes. Fifth: reach the byline, where crosses convert at 4.2% against 1.4% from early positions. Then four plans the data rejects and that would waste a training week: pressing their build-up (their pass-failure rate is lower than their opponents\u2019 in every third), waiting for them to sit deep (the block moves one metre between score states), targeting a left-right bias (my own finding, withdrawn), and countering from their corners (82 deliveries, zero shots against within 25 seconds). Ends with a one-page dressing-room summary.",
      ko: "같은 29경기를, 김천을 상대할 구단의 분석관이 감독에게 올리는 문서로 다시 썼다. 데이터가 지지하는 순서대로 공략 지점 다섯 개. 첫째, 그들이 먼저 넣게 두어도 된다 \u2014 리드 중 90분당 2.58실점(기대 1.42, 포아송 p=0.027)인데 동점과 열세에서는 오히려 기대보다 덜 먹는다. 그들이 앞서고 우리가 쫓는 그림이 우리에게 유리하다는 뜻이다. 둘째, 데드볼을 만들어라. 득실차 \u22128의 전부가 정지 상황이고(세트피스 2:12, 오픈플레이 26:24) 세트피스 실점 8건 중 7건이 데드볼 3초 이내에 끝났다. 셋째, 박스 안에서 접촉을 만들어라 \u2014 피PK 6, 획득 0, 리그 최악의 \u22126이고 그중 4개가 추가시간이다. 넷째, 이정택과 변준수를 피해서 올려라. 가장 많이 뜨는 센터백 둘이다. 표본은 작지만 김현우·이강현도 65%대이고, 나머지 주전급은 50% 이하다. 출전 시간이 가장 긴 186cm 공격수도 39.2%다. 다섯째, 골라인까지 파고들어라 \u2014 전환율 4.2% 대 1.4%. 그리고 훈련 한 주를 낭비하게 될 계획 네 가지를 기각 근거와 함께 적었다. 빌드업 압박(그들의 패스 실패율이 전 구역에서 상대보다 낮다), 내려앉을 거라는 가정(블록이 1m만 움직인다), 좌우 편향 공략(내가 냈다가 철회한 발견), 그들 코너에서의 역습 설계(배달 82개 이후 25초 내 우리 슛 0회). 마지막은 라커룸에 붙이는 한 장 요약이다.",
    },
    blurb: {
      en: "The same dataset, written as a pre-match briefing for whoever plays them next. Five ways in \u2014 and four plans the data rejects, including one of my own.",
      ko: "같은 데이터를 김천을 상대할 팀의 경기 전 브리핑으로 다시 썼다. 공략 지점 다섯 개, 그리고 기각된 계획 네 개. 내가 낸 것 하나를 포함해서.",
    },
    stats: {
      en: [["2.58 vs 1.42", "conceded vs expected per 90 while leading"], ["6 / 0", "penalties conceded / won, worst in the league"], ["39.1%", "aerial win rate in the attacking third"], ["2 : 12", "set-piece goals for and against"]],
      ko: [["2.58 vs 1.42", "리드 중 90분당 실점과 기대실점"], ["6 / 0", "피PK와 획득PK, 리그 최악"], ["39.1%", "공격 진영 공중볼 승률"], ["2 : 12", "세트피스 득실"]],
    },
  },
  {
    slug: "daejeon",
    no: "09",
    publishedAt: "2026-09-11",
    competition: {
      en: "K League 1 2026 · Daejeon Hana Citizen · 27 matches, 40,130 events",
      ko: "하나은행 K리그1 2026 · 대전하나시티즌 · 27경기 · 이벤트 40,130건",
    },
    title: {
      en: "Nine Silences",
      ko: "아홉 번의 침묵",
    },
    sub: {
      en: "Third in the league for entering the final third, sixth for shooting. The problem was never arriving but what followed. Nine of 27 matches ended goalless and all nine fall before R19 — and opponents did not lock the game: the height of their defensive actions was 67.4 in those matches against 68.6 in the rest. Control for the time confound and for the circularity of comparing a 0-0 phase that ends when the goal goes in, and a fixed opening 15-minute window says the same thing. Passes differ by 11%, entries by 11%, and left-side key passes run 0.67 against 6.00. The silences had begun by the fifteenth minute. After R20 there was never another. Restricted to the seven clubs played in both halves, goals went 1.36 to 2.12 and xG per shot 0.114 to 0.144 — while the number of shots barely moved, 11.45 to 11.75. What changed was location: shots inside 12m rose 81%, from 2.69 to 4.87, while shots beyond 25m actually increased. They did not stop shooting from range; they gained shots from close in. Nobody was signed. Every second-half regular was already there in R1. Lee Myung-jae (16) went from 42% to 88% full matches, the left-side key passes gathered from five players into his 42%, and the people standing in the box settled with them. But the obvious explanation — continuity restores sharpness — does not survive testing: across 24,894 player-matches in three seasons, 493 within-player cases give +0.04pp and p = 0.75. Form attached to the connection, not to the players.",
      ko: "파이널서드에 리그 3위로 들어가면서 슛은 6위다. 들어가는 능력이 아니라 도착한 뒤가 문제인 팀이다. 27경기 중 9경기가 무득점이고, 그 아홉 번이 전부 R19 이전에 몰려 있다. 상대가 잠근 것이 아니다 — 상대 수비 액션의 높이는 무득점 67.4, 득점 68.6으로 사실상 같았다. 시기 교란과 순환을 모두 통제하고 경기 시작 15분 고정창으로 다시 재도 결과는 같다. 패스는 11%, 진입도 11%밖에 차이나지 않는데 왼쪽 키패스가 0.67 대 6.00이다. 아홉 번의 침묵은 킥오프 15분부터 이미 시작돼 있었다. R20 이후에는 한 번도 없었다. 전·후반기에 모두 만난 7개 팀으로 좁혀도 득점 1.36→2.12, 슛당 xG 0.114→0.144다. 그런데 슛 개수는 11.45→11.75로 거의 그대로다. 바뀐 것은 자리다 — 12m 안쪽 슛이 2.69→4.87회로 81% 늘고, 25m 밖은 오히려 늘었다. 먼 슛을 참은 게 아니라 가까운 슛이 생겼다. 그 사이 영입은 0명이고 후반기 주전은 전원 R1부터 있던 선수다. 이명재(16)의 풀타임 비율이 42%에서 88%로 오르며 왼쪽 키패스가 다섯 명 분산에서 그 한 명 42%로 모였고, 박스 안에 서는 사람도 같이 고정됐다. 다만 「꾸준히 뛰면 폼이 오른다」는 설명은 2024~2026 세 시즌 12개 구단 24,894행에서 검정하면 사라진다(493건, +0.04%p, p=0.75). 폼은 개인이 아니라 연결에 붙었다.",
    },
    blurb: {
      en: "Third in the league for entering the final third, sixth for shooting. All nine goalless matches fall before R19 — and the silence had already begun by the fifteenth minute.",
      ko: "파이널서드에는 리그 3위로 들어가는데 슛은 6위다. 무득점 9경기는 전부 R19 이전이고, 그 침묵은 킥오프 15분부터 시작돼 있었다.",
    },
    stats: {
      en: [["0.059", "shots per final-third action, 11th of 12"], ["0.67 vs 6.00", "left-side key passes, first 15 minutes"], ["+81%", "shots from inside 12m, second half of the season"], ["p = 0.75", "continuity effect on passing, 493 within-player cases"]],
      ko: [["0.059", "파이널서드 활동 1회당 슛, 12팀 중 11위"], ["0.67 vs 6.00", "경기 시작 15분 왼쪽 키패스"], ["+81%", "후반기 12m 안쪽 슛"], ["p = 0.75", "연속 출전 효과, 선수 고정효과 493건"]],
    },
  },
  {
    slug: "gwangju-end",
    no: "08",
    publishedAt: "2026-09-11",
    competition: {
      en: "K League 1 2026 · Gwangju FC · score state controlled · league pool 110 matches, 158,043 events",
      ko: "하나은행 K리그1 2026 · 광주FC · 스코어 상태 통제 · 리그 풀링 110경기 · 이벤트 158,043건",
    },
    title: {
      en: "No One at the End",
      ko: "통로 끝에 아무도 없다",
    },
    sub: {
      en: "Episode 7 pointed at the defenders. That was a symptom, not an answer. Control for score state and the picture inverts. Split the −4.6pp progression gap while behind by standardisation and the distribution effect is +0.06pp — effectively zero, meaning changing who receives the ball will not move it. The gap sits entirely in execution, and the midfielders are at 20.1% against the league’s 20.3%. That leaves the defenders, and they are not the cause either. League defenders, once behind, play into the final third more often (15.4→17.9%) and more successfully (61.5→72.5%), because the opponent drops off. Gwangju attempt fewer (14.1→11.2%) and complete fewer of those (63.7→59.7%) — yet at level score they complete 63.7% against the league’s 61.5%. If technique were the constraint, completion would move the same way. It is empty ahead of them: 116 final-third events per 90 while behind is last of 12, and the gap to 11th-placed Bucheon on 180 is wider than Bucheon to Seoul in first. Middle-third activity in the same phase is 323 against 348, a 7% difference, so it is not a shortage of the ball. Rebuild the measure from events our own passing cannot create — pressing, duels and fouls won in the final third — and Gwangju are still last, 20.7 against 32.8, correlating with progression at +0.68 across the 12 clubs. They are the only side whose share of play in the final third fails to rise when they fall behind: +1.1pp against a league average of +6.7pp. The passers are already here — five of them progress at 24.6% while behind, above the league midfield average of 20.3%, and most are playing now. At Seoul in R14, over the 48 minutes after conceding in the 48th, the final-to-middle ratio went from 0.205 to 0.636, clearing the league’s behind-state average of 0.607. Same evening, same squad. Where the data stops is headcount: a player who never touches the ball still does not exist in it.",
      ko: "7편은 광주의 통로가 닫힌 이유로 수비수를 지목했다. 그건 답이 아니라 증상이었다. 스코어 상태를 통제하고 다시 들어가면 그림이 뒤집힌다. 열세 국면 전달률 격차 −4.6pp를 표준화로 쪼개면 배분 효과는 +0.06pp, 사실상 0이다 — 공을 누구에게 쥐여줄지 바꿔도 움직이지 않는다는 뜻이다. 격차는 전부 수행 쪽이고, 미드필더는 20.1%로 리그 20.3%와 같다. 남는 건 수비수인데 그들도 원인이 아니다. 리그 수비수는 지고 있을 때 final third로 더 자주 넣고(15.4→17.9%) 더 잘 통한다(61.5→72.5%). 상대가 물러서기 때문이다. 광주는 덜 넣고(14.1→11.2%) 시도한 것마저 덜 통한다(63.7→59.7%). 그런데 동점일 때 광주의 성공률은 63.7%로 리그 61.5%보다 높다. 기술이 문제라면 성공률이 같은 방향으로 움직여야 한다. 앞이 비어 있기 때문이다 — 열세 국면 final third 활동 116회/90분은 리그 최하위이고, 11위 부천 180과의 거리가 부천부터 1위 서울까지의 거리보다 멀다. 같은 국면 middle third는 323 대 348로 7% 차이뿐이니 점유 부족이 아니다. 우리 패스와 무관한 지표(final third에서의 압박·경합·파울획득)로 다시 재도 20.7 대 32.8로 최하위이고, 12팀 횡단면 상관은 +0.68이다. 지고 있을 때 무게를 앞으로 옮기지 않는 팀은 리그에서 광주뿐이다 — final third 비중 변화 +1.1pp, 리그 평균 +6.7pp. 그리고 전달할 선수는 이미 있다. 다섯 명이 열세에서 24.6%로 리그 미드필더 평균 20.3%를 넘고, 대부분 지금 뛴다. R14 서울전 후반 48분에 실점한 뒤 48분 동안 final third : middle third 비율이 0.205에서 0.636으로 올라 리그 열세 평균 0.607을 넘겼다. 같은 저녁, 같은 선수단이다. 데이터가 멈추는 곳은 인원이다 — 볼을 만지지 않은 선수는 여전히 이 데이터에 없다.",
    },
    blurb: {
      en: "Episode 7 pointed at the defenders. Control for score state and they turn out to be a symptom — what is actually missing is anyone at the end of the channel.",
      ko: "7편이 지목한 수비수는 원인이 아니라 증상이었다. 스코어 상태를 통제하면 문제는 통로 끝의 빈 공간으로 옮겨간다.",
    },
    stats: {
      en: [["+0.06pp", "of the \u22124.6pp progression gap that distribution explains"], ["20.1% vs 20.3%", "midfield progression while behind, Gwangju vs league"], ["116 vs 220", "final-third events per 90 while behind, 12th of 12"], ["0.205 \u2192 0.636", "final : middle ratio after conceding, R14 at Seoul"]],
      ko: [["+0.06pp", "\u22124.6pp 전달률 격차 중 배분 효과"], ["20.1% vs 20.3%", "열세 국면 미드필더 전달률, 광주와 리그"], ["116 vs 220", "열세 국면 final third 활동 90분당, 리그 12위"], ["0.205 \u2192 0.636", "R14 서울전 실점 후 final : middle 비율"]],
    },
  },
  {
    slug: "gwangju",
    no: "07",
    publishedAt: "2026-09-10",
    competition: {
      en: "K League 1 2026 · Gwangju FC · 27 matches, 38,899 events",
      ko: "하나은행 K리그1 2026 · 광주FC · 27경기 · 이벤트 38,899건",
    },
    title: {
      en: "Gwangju When Behind",
      ko: "지고 있을 때의 광주",
    },
    sub: {
      en: "The sentence you hear is \u201cthey survived on teenagers, then signed heavily and still can\u2019t win\u201d. The first half checks out \u2014 a FIFA registration ban ran from September 2025 to June 2026, and Gwangju alone used 53.3% of every under-19 minute played in the league. The second half is wrong. Against the ten clubs they met in both halves of the season, shots rose 26%, xG 49% and goals conceded fell 28%; box shots went up 67% and expected points 33%. Actual points went 0.47 to 0.50. Exactly one number never moved: middle-third possession converted into final-third entries, 0.11 both before and after twelve new players debuted. Their progression rate of 10.4% is 12th of 12 \u2014 while their volume of middle-third passing is 7th. Defender share of the middle third is not the cause; Incheon, Seoul and Pohang all give their defenders as much of it. What separates them is that Gwangju\u2019s defenders progress at 8.7% against Gangwon\u2019s 16.4%. And the decisive split is score state: league defenders raise their progression rate by 3.6 points when losing, Gwangju\u2019s drop 2.6, and seven of their nine defenders move the same way. Match the distance and the lane and Gwangju\u2019s defenders equal the league or beat it \u2014 so this is a choice about direction, not a limit of technique. Where it stops is off the ball: a player who never touches it does not exist in this data.",
      ko: "가장 많이 쓰이는 문장은 \u201c어린 선수로 버티다 여름에 보강했는데도 안 된다\u201d이다. 앞의 절반은 맞다 \u2014 FIFA 선수등록 금지가 2025년 9월부터 2026년 6월까지 이어졌고, 리그 전체 U19 출전 지분의 53.3%를 광주 혼자 썼다. 뒤의 절반은 틀렸다. 전·후반기 모두 만난 10개 팀 기준으로 슛 +26%, xG +49%, 실점 −28%였고 박스 안 슛은 +67%, 기대 승점은 +33%였다. 실제 승점은 0.47에서 0.50으로 갔다. 27경기 내내 한 번도 안 움직인 숫자는 하나다 \u2014 중앙 지역 진입당 전달 0.11, 선수 12명이 데뷔한 전후가 소수점 둘째 자리까지 같다. 전달률 10.4%는 리그 12위인데 중앙 지역 패스 총량은 7위다. 수비수가 중앙을 점유해서가 아니다. 인천\u00b7서울\u00b7포항도 똑같이 점유한다. 갈리는 건 그 수비수의 전달률이고, 광주 8.7% 대 강원 16.4%다. 결정적인 건 스코어 상태다 \u2014 리그 수비수는 지고 있을 때 전달률을 3.6%p 올리는데 광주 수비수는 2.6%p 내리고, 아홉 명 중 일곱 명이 같은 방향으로 움직인다. 같은 거리\u00b7같은 레인으로 맞추면 광주 수비수도 리그와 같거나 낫다 \u2014 기술이 아니라 방향의 선택이다. 데이터가 멈추는 곳은 오프더볼이다. 볼을 만지지 않은 선수는 이 데이터에 존재하지 않는다.",
    },
    blurb: {
      en: "Twelve players debuted in the summer and almost every number improved. The points did not — and neither did one number, 0.11, from start to finish.",
      ko: "여름에 12명이 데뷔했고 슛·xG·실점이 모두 좋아졌다. 승점만 그대로였고, 27경기 내내 0.11 하나가 움직이지 않았다.",
    },
    stats: {
      en: [["+33% vs +0.03", "gain in expected points vs actual points"], ["0.11 \u2192 0.11", "middle-third progression per entry, unchanged"], ["8.7%", "defender progression rate, 12th of 12"], ["+3.6 vs \u22122.6", "change when losing, league vs Gwangju defenders"]],
      ko: [["+33% vs +0.03", "기대 승점 상승분과 실제 승점 상승분"], ["0.11 \u2192 0.11", "중앙 지역 진입당 전달, 27경기 불변"], ["8.7%", "수비수 전달률, 리그 12위"], ["+3.6 vs \u22122.6", "지고 있을 때, 리그와 광주 수비수"]],
    },
  },
  {
    slug: "jeju",
    no: "06",
    publishedAt: "2026-09-09",
    competition: {
      en: "K League 1 2026 · Jeju SK · 27 matches, 38,432 events",
      ko: "하나은행 K리그1 2026 · 제주SK · 27경기 · 이벤트 38,432건",
    },
    title: {
      en: "The risk they never bought, the chances they never got",
      ko: "사지 않은 위험, 사지 못한 기회",
    },
    sub: {
      en: "Jeju absorb organised attacks better than anyone in the league — they allowed 140 shots and 15.80 xG from opponents' slow build and conceded seven, 0.44× the expected rate. What beats them is the counter: 42% of goals conceded, at 1.88× expected. The first draft blamed the goalkeeper, and it was wrong twice over. Wrong once because the definition of \u201closing the ball\u201d had included lost duels — 118 of 129 duel losses in their own last third happened while the opponent already had the ball, and stripping them out cut the danger of a deep turnover from 5.1% to 1.5%, level with every other zone. Wrong again because Kim Dong-jun completes 45.1% of his passes over 30m, fourth of 11 keepers in a merged 73-match benchmark, and his 221 losses produced zero goals. The counters begin somewhere specific: a short forward pass in the defensive third, where Jeju fail 30.0% against opponents' 17.9% — and in the two box corners, more than half the time. Adjust for location across 18 cells and one man is cleared while four are not. Going long costs nothing and returns 0.061 shots per phase. That is what nine draws are made of.",
      ko: "제주는 상대가 조립해 들어오는 공격을 리그에서 가장 잘 막는다 — 상대 지공에서 슛 140개와 xG 15.80을 허용하고 7골만 먹었다. 기대의 0.44배다. 뚫리는 건 역습뿐이고, 실점의 42%가 거기서 기대의 1.88배로 나왔다. 1차 초안은 골키퍼를 지목했고 두 번 틀렸다. 한 번은 ‘볼 상실’의 정의에 경합 패배를 넣었기 때문이다 — 최후방 경합 상실 129회 중 118회는 이미 상대 공격 중이었고, 그걸 빼면 깊은 상실의 위험도가 5.1%에서 1.5%로 떨어져 다른 구간과 같아진다. 또 한 번은 김동준의 30m 이상 패스 성공률이 45.1%로 병합 73경기 벤치마크에서 11명 중 4위이고, 그가 잃은 221회에서 나온 실점이 0이기 때문이다. 역습의 기점은 따로 있다 — 디펜시브 서드에서 앞으로 붙이는 짧은 패스다. 제주 30.0%, 상대 17.9%. 박스 양옆 구석에서는 절반 넘게 끊긴다. 18칸으로 자리를 보정하면 한 명은 누명을 벗고 네 명이 남는다. 길게 차는 건 공짜이고, 그리고 국면당 0.061슛을 낳는다. 그게 무승부 아홉 번의 정체다.",
    },
    blurb: {
      en: "Nobody in the league absorbs organised attacks better; only the counter beats them. The first draft blamed the goalkeeper and was wrong twice over.",
      ko: "지공은 리그에서 가장 잘 막고 역습에만 뚫린다. 1차 초안이 지목한 골키퍼는 두 번 틀렸다.",
    },
    stats: {
      en: [["0.44×", "goals conceded vs xG from opponents' slow build"], ["0 of 11", "counter goals originated by the goalkeeper"], ["30.0% vs 17.9%", "short forward pass failure, defensive third"], ["0.061", "shots per fast-break phase"]],
      ko: [["0.44배", "상대 지공 기대 대비 실점"], ["11중 0", "골키퍼가 기점인 역습 실점"], ["30.0% vs 17.9%", "디펜시브 서드 전진 패스 실패율"], ["0.061", "역습형 국면당 슛"]],
    },
  },
  {
    slug: "pohang",
    no: "05",
    publishedAt: "2026-09-07",
    competition: {
      en: "K League 1 2026 \u00b7 Pohang Steelers \u00b7 27 matches, 38,362 events",
      ko: "\ud558\ub098\uc740\ud589 K\ub9ac\uadf81 2026 \u00b7 \ud3ec\ud56d \uc2a4\ud2f8\ub7ec\uc2a4 \u00b7 27\uacbd\uae30 \u00b7 \uc774\ubca4\ud2b8 38,362\uac74",
    },
    title: {
      en: "Pohang get to the final third. Then they stop.",
      ko: "\ud3ec\ud56d\uc740 final third\uae4c\uc9c0 \uac04\ub2e4. \uadf8\ub9ac\uace0 \uac70\uae30\uc11c \uba48\ucd98\ub2e4.",
    },
    sub: {
      en: "Twenty-four goals is 11th in K League 1, and this team is 7th. Two answers came first and both were wrong \u2014 \u201cthe goals vanish at home\u201d is really \u201cthey played no home games during the good spell\u201d, and \u201copponents sit deeper at the Steelyard\u201d disappears the moment you cut to the window before the first goal. On the time axis the season splits in three: blocks 1 and 2 created the same amount (1.44 and 1.41 xG a match) and only the finishing differed, so the early drought was a number waiting to come back. Block 3 is a different kind of thing \u2014 creation itself fell 34%. Lee Ho-jae left for Darmstadt on 29 July, and since then shots (10.3 \u2192 10.6) and final third passes (118 \u2192 131) have both risen while the share of shots taken inside the box collapsed from 71% to 58%. He had 24.2% of the team's box shots and the second name on that list is a centre-back, 32% of whose shots follow a set piece. The crosses went up 15% and the aerial duels fell 30%. 109 corners have produced one goal all season \u2014 with a 191cm target man in the side. The transfer did not create the problem; it published it.",
      ko: "24\ub4dd\uc810\uc740 \ub9ac\uadf8 11\uc704\uc778\ub370 \uc21c\uc704\ub294 7\uc704\ub2e4. \uba3c\uc800 \ub098\uc628 \ub450 \uac1c\uc758 \ub2f5\uc740 \ub458 \ub2e4 \ud2c0\ub838\ub2e4 \u2014 \u201c\ud648\uc5d0\uc11c \uace8\uc774 \uc0ac\ub77c\uc9c4\ub2e4\u201d\ub294 \uc0ac\uc2e4 \u201c\uc798\ud558\ub358 \uc2dc\uae30\uc5d0 \ud648 \uacbd\uae30\uac00 \ud558\ub098\ub3c4 \uc5c6\uc5c8\ub2e4\u201d\uc600\uace0, \u201c\ud648\uc5d0\uc11c \uc0c1\ub300\uac00 \ub0b4\ub824\uc549\ub294\ub2e4\u201d\ub294 \uccab \uace8 \uc774\uc804 \uad6c\uac04\ub9cc \uc790\ub974\uba74 \uc0ac\ub77c\uc84c\ub2e4. \uc2dc\uac04\ucd95\uc73c\ub85c \ubcf4\uba74 \uc2dc\uc98c\uc740 \uc138 \uad6c\uac04\uc774\ub2e4. 1\u00b72\uad6c\uac04\uc740 \uacbd\uae30\ub2f9 xG 1.44\uc640 1.41\ub85c \uac19\uc740 \uc591\uc744 \ub9cc\ub4e4\uc5c8\uace0 \uacb0\uacfc\ub9cc \ub2ec\ub790\ub2e4 \u2014 \ucd08\ubc18\uc758 \ubd80\uc9c4\uc740 \ub418\ub3cc\uc544\uc62c \uac12\uc774\uc5c8\ub2e4. 3\uad6c\uac04\uc740 \uc885\ub958\uac00 \ub2e4\ub974\ub2e4 \u2014 \ub9cc\ub4dc\ub294 \uc591 \uc790\uccb4\uac00 34% \ubb34\ub108\uc84c\ub2e4. 7\uc6d4 29\uc77c \uc774\ud638\uc7ac\uac00 \ub2e4\ub984\uc288\ud0c0\ud2b8\ub85c \ub5a0\ub09c \ub4a4, \uc219(10.3 \u2192 10.6)\ub3c4 final third \ud328\uc2a4(118 \u2192 131)\ub3c4 \ub298\uc5c8\ub294\ub370 box \uc548 \uc219 \ube44\uc911\ub9cc 71%\uc5d0\uc11c 58%\ub85c \ubb34\ub108\uc84c\ub2e4. \uadf8\uac00 \ud300\uc758 box \uc548 \uc219 24.2%\ub97c \uac00\uc84c\uace0, \ub450 \ubc88\uc9f8 \uc774\ub984\uc740 \uc0ac\uc2e4\uc0c1 set piece \uc804\uc6a9\uc778 \uc13c\ud130\ubc31\uc774\ub2e4. \ud06c\ub85c\uc2a4\ub294 15% \ub298\uace0 aerial duel\uc740 30% \uc904\uc5c8\ub2e4. \ucf54\ub108\ud0b9 109\uac1c\uc5d0\uc11c \ub098\uc628 \uace8\uc740 \ud55c \uac1c\ub2e4 \u2014 191cm target man\uc744 \ub370\ub9ac\uace0. \uc774\uc801\uc740 \ubb38\uc81c\ub97c \ub9cc\ub4e0 \uac8c \uc544\ub2c8\ub77c \ub4dc\ub7ec\ub0c8\ub2e4.",
    },
    blurb: {
      en: "After Lee Ho-jae left for Darmstadt, shots and final-third passes both rose while the share of shots taken inside the box fell from 71% to 58%.",
      ko: "final third까지는 간다. 이호재가 떠난 뒤 슛도 패스도 늘었는데 박스 안 슛 비중만 71%에서 58%로 무너졌다.",
    },
    stats: {
      en: [["71% \u2192 58%", "share of shots taken inside the box"], ["1.44 / 1.41 / 0.93", "xG per match, three blocks"], ["24.2%", "one player's share of box shots"], ["109 \u2192 1", "corners to goals, all season"]],
      ko: [["71% \u2192 58%", "box \uc548 \uc219 \ube44\uc911"], ["1.44 / 1.41 / 0.93", "\uacbd\uae30\ub2f9 xG, \uc138 \uad6c\uac04"], ["24.2%", "\ud55c \uba85\uc774 \uac00\uc9c4 box \uc548 \uc219 \uc9c0\ubd84"], ["109 \u2192 1", "\ucf54\ub108\ud0b9\uacfc \uadf8\uc5d0\uc11c \ub098\uc628 \uace8"]],
    },
  },
  {
    slug: "jeonbuk",
    no: "04",
    publishedAt: "2026-09-07",
    competition: {
      en: "K League 1 2026 · Jeonbuk Hyundai · 27 matches, 38,079 events",
      ko: "하나은행 K리그1 2026 · 전북 현대 · 27경기 · 이벤트 38,079건",
    },
    title: {
      en: "Jeonbuk defend with possession. The same possession works against them going forward.",
      ko: "전북은 소유로 수비한다. 그 소유가 공격에서는 반대로 작동한다.",
    },
    sub: {
      en: "Jeonbuk make fewer defensive actions than almost anyone in K League 1 and concede the second fewest goals. That is not bad-team arithmetic — divide by exposure and their defensive volume is third in the league, with a lower PPDA than their opponents. There is simply less to defend. But the same possession inverts at the other end. Split the season into possession phases and Jeonbuk are two teams: fast breaks return 1.90× their expected goals — better than Ulsan's 1.60× — while slow build returns 0.37× against Ulsan's 0.78×. The share of shots reaching the target is identical; only the share that goes in is halved. All 12.2 of the goals they have lost are in slow build, and the loss is attached to the phase, not the player — Mota and Lee Dong-jun have 36 shots and no goals from slow build, and score to expectation on the break. The first answer this piece found, \u201cthey win with less of the ball\u201d, was a scoreboard artefact, and the wrong turn is left in.",
      ko: "수비 행위는 리그 최하위권인데 실점은 두 번째로 적다. 못하는 팀의 산술이 아니다 \u2014 노출로 나누면 수비량은 리그 3위이고 PPDA는 상대보다 낮다. 수비할 일이 적을 뿐이다. 그런데 같은 소유가 반대편에서는 거꾸로 작동한다. 시즌을 소유 국면으로 쪼개면 전북은 두 팀이다. 역습 국면은 기대의 1.90배를 넣어 울산(1.60배)보다도 좋고, 지공 국면은 0.37배다(울산 0.78배). 유효슛을 만드는 비율은 같고 골이 되는 비율만 절반이다. 잃은 골 12.2개가 전부 지공에 있으며, 그 손실은 선수가 아니라 국면에 붙어 있다 \u2014 모따와 이동준은 지공에서 36슛 0골이지만 역습에서는 기대대로 넣는다. 이 글이 처음 찾은 답 \u201c볼을 많이 가지면 못 이긴다\u201d는 스코어보드가 만든 착시였고, 틀린 과정을 지우지 않고 남겼다.",
    },
    blurb: {
      en: "Almost the fewest defensive actions in K League 1 and the second-fewest goals conceded. The same possession inverts at the other end.",
      ko: "수비 행위는 리그 최하위권인데 실점은 두 번째로 적다. 그런데 같은 소유가 공격에서는 거꾸로 작동한다.",
    },
    stats: {
      en: [["11th → 3rd", "defensive volume, per opponent pass"], ["1.90× / 0.37×", "fast break vs slow build, goals ÷ xG"], ["12.1% / 23.7%", "on-target → goal, slow build vs Ulsan"], ["12.2 goals", "all of the shortfall, in slow build"]],
      ko: [["11위 → 3위", "노출로 나눈 수비량"], ["1.90배 / 0.37배", "역습 대 지공, 골 ÷ xG"], ["12.1% / 23.7%", "유효슛→골, 지공 대 울산 지공"], ["12.2골", "잃은 골 전부가 지공에"]],
    },
  },
  {
    slug: "ulsan",
    no: "03",
    publishedAt: "2026-09-05",
    competition: {
      en: "K League 1 2026 · Ulsan HD · 26 matches, 38,593 events",
      ko: "하나은행 K리그1 2026 · 울산 HD · 26경기 · 이벤트 38,593건",
    },
    title: {
      en: "Ulsan create the most in the league, and the latest.",
      ko: "울산은 가장 많이 만들고, 가장 늦게 만든다.",
    },
    sub: {
      en: "A team second on points has a goal difference of +4. That single number started this. Ulsan lead K League 1 for key passes and shots on target, they take half their shots within three passes of winning the ball, and they create 1.7× as much after the break as before it — double when they go in without a lead. Yet they have never won from behind at half-time: 0 wins in 8. They score at 0.95 of expected and concede at 1.09, and the leak is at the edge of the box. The first two answers this piece found — “they win with less of the ball”, “fewer entries, more shots” — both turned out to be artefacts of the scoreline, and the wrong turns are left in.",
      ko: "승점 2위 팀의 득실차가 +4다. 그 숫자 하나에서 시작했다. 키패스와 유효슈팅이 리그 1위이고, 슛의 절반이 공을 되찾은 뒤 3패스 안에 나오며, 후반에 전반의 1.7배를 만든다 — 앞서지 못한 채 들어온 후반에는 두 배다. 그런데 전반에 뒤진 8경기에서 한 번도 이기지 못했다. 골은 기대의 0.95배, 실점은 1.09배 — 새는 곳은 페널티 박스 언저리다. 이 글이 처음 찾은 두 개의 답, “점유율이 낮을 때 이긴다”와 “적게 들어가고 많이 쏜다”는 둘 다 스코어보드가 만든 착시였고, 틀린 과정을 지우지 않고 그대로 남겼다.",
    },
    blurb: {
      en: "First in the league for key passes and shots on target, with a goal difference of +4. Eight matches behind at half-time, zero wins.",
      ko: "키패스와 유효슈팅이 리그 1위인데 득실차는 +4다. 전반에 뒤진 8경기에서 한 번도 이기지 못했다.",
    },
    stats: {
      en: [["1st / 1st", "key passes / shots on target"], ["1.7×", "second-half xG vs first"], ["0 in 8", "wins from behind at half-time"], ["1.45×", "conceded vs xG at the box edge"]],
      ko: [["1위 / 1위", "키패스 / 유효슈팅"], ["1.7배", "전반 대비 후반 xG"], ["8경기 0승", "전반에 뒤진 경기"], ["1.45배", "박스 언저리 실점/피xG"]],
    },
  },
  {
    slug: "fcseoul",
    no: "02",
    publishedAt: "2026-09-05",
    competition: {
      en: "K League 1 2026 · FC Seoul · 25 matches, 34,518 events",
      ko: "하나은행 K리그1 2026 · FC서울 · 25경기 · 이벤트 34,518건",
    },
    title: {
      en: "Seoul do not do more. They score more.",
      ko: "서울은 더 많이 하지 않는다. 더 많이 넣는다.",
    },
    sub: {
      en: "They are a possession side — 56.0%, short out of the back. But the further forward they go the wider they are pushed: 82% of their entries into the final third come down a channel, 66% of their box entries are crosses, and 46.5% of those crosses are cleared or blocked before they become anything. The volume of chances they build is level with the 2nd and 3rd best in the league. The points are 15 clear. The difference is made at the last touch — and whether that is skill or variance is the one question this piece refuses to settle.",
      ko: "공을 갖는 팀이 맞다 — 점유율 56.0%, 뒤에서는 짧게 나간다. 그런데 앞으로 갈수록 옆으로 밀린다. 파이널서드 진입의 82%가 좌우 채널이고, 박스 투입의 66%가 크로스이며, 그 크로스의 46.5%는 슈팅이 되기 전에 잘린다. 만들어낸 기회의 양은 리그 2·3위와 거의 같다. 승점은 15점 앞선다. 차이는 마지막 한 번에서 났다 — 그것이 실력인지 우연인지만은 이 글이 끝까지 결론 내리지 않는다.",
    },
    blurb: {
      en: "They build about as many chances as the second and third best sides in the league, and lead by 15 points. The difference is made at the last touch.",
      ko: "만들어낸 기회의 양은 리그 2·3위와 거의 같은데 승점은 15점 앞선다. 차이는 마지막 한 번에서 났다.",
    },
    stats: {
      en: [["18%", "final-third entries through the middle"], ["46.5%", "crosses cleared or blocked"], ["43.5%", "shots on target → goals (1st)"], ["+0.41", "xG difference per match"]],
      ko: [["18%", "파이널서드 진입 중 중앙"], ["46.5%", "잘려나간 크로스"], ["43.5%", "유효슛당 득점 (리그 1위)"], ["+0.41", "경기당 xG 차이"]],
    },
  },
  {
    slug: "hwaseong",
    no: "01",
    publishedAt: "2026-09-04",
    competition: {
      en: "K League 2 2026 · Hwaseong FC · 23 matches, 33,522 events",
      ko: "하나은행 K리그2 2026 · 화성FC · 23경기 · 이벤트 33,522건",
    },
    title: {
      en: "Hwaseong are not a side that holds the ball",
      ko: "화성은 공을 갖는 팀이 아니라 공을 쓰는 팀이다",
    },
    sub: {
      en: "They attempt the second-fewest passes in the league and get more box shots out of each one than anybody. Their long-pass share is third-highest while their duel count is the lowest and their offside count the highest — the ball goes behind the line, not into a body. And the football only completes itself after the break: 99 shots in first halves become 169 in second halves, with possession unchanged at 45%. Nine figures, and the four matches that show it best.",
      ko: "리그에서 두 번째로 패스를 적게 하면서 패스 한 번당 박스 안 슈팅은 가장 많이 만든다. 긴 패스는 리그 3위인데 몸싸움은 리그에서 가장 적고 오프사이드는 가장 많다 — 사람에게 붙이지 않고 뒷공간으로 보낸다는 뜻이다. 그리고 이 축구는 후반에 완성된다. 점유율은 45%로 그대로인 채 전반 슈팅 99개가 후반 169개가 된다. 그림 9종과, 그것을 가장 잘 보여주는 4경기.",
    },
    blurb: {
      en: "Second-fewest passes in the league, most box shots per pass. And the football only completes itself after the break.",
      ko: "패스는 리그에서 두 번째로 적은데 패스당 박스 안 슛은 가장 많다. 그리고 이 축구는 후반에 완성된다.",
    },
    stats: {
      en: [["16th / 1st", "passes / box shots per pass"], ["last / 1st", "duels / offsides"], ["99 → 169", "shots, 1st half → 2nd"], ["−0.05", "possession vs points"]],
      ko: [["16위 / 1위", "패스량 / 패스당 박스슛"], ["최하위 / 1위", "경합 / 오프사이드"], ["99 → 169", "전반 → 후반 슈팅"], ["−0.05", "점유율과 승점 상관"]],
    },
  },
];

const COPY = {
  eyebrow: { en: "02 / What the data says", ko: "02 / 데이터가 말하는" },
  title1: { en: "One club,", ko: "한 팀을" },
  title2: { en: "read all the way through.", ko: "끝까지 읽어본다" },
  intro: {
    en: "A series that takes one club or one competition and reads it to the end using nothing but public data. Every source, every definition of mine, and every question the data could not answer is written into each piece.",
    ko: "한 팀 또는 한 대회를 공개 데이터만으로 끝까지 읽어보는 연재. 모든 수치의 출처와 내가 만든 정의, 그리고 데이터가 답하지 못한 지점까지 매 편에 함께 적는다.",
  },
  next: {
    en: "Next episodes are being collected. Suggestions welcome.",
    ko: "다음 편은 수집 중입니다. 보고 싶은 팀이 있으면 알려주세요.",
  },
} as const;

export default function DataSeriesGallery() {
  const locale = useLocale();
  const episodes = [...EPISODES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <CardIndex
      back={{ href: "/match-analysis", label: locale === "ko" ? "경기 분석 & 새로운 개념" : "Match Analysis & Essays" }}
      eyebrow={COPY.eyebrow[locale]} title={COPY.title1[locale]} accent={COPY.title2[locale]} intro={COPY.intro[locale]}
      enterLabel={locale === "ko" ? "읽기" : "Read"} previewLabel={locale === "ko" ? "미리보기" : "Preview"}
      note={COPY.next[locale]}
      items={episodes.map((ep) => ({
        href: `/match-analysis/data-series/${ep.slug}`,
        code: ep.companion ? ep.companion[locale] : (locale === "ko" ? `${ep.no}편` : `No. ${ep.no}`),
        num: ep.publishedAt,
        context: ep.competition[locale],
        title: ep.title[locale],
        short: ep.blurb[locale],
        stats: ep.stats[locale],
        meta: ep.koOnly && locale === "en" ? "KOREAN EDITION" : undefined,
        thumb: thumbSrc(`ds-${ep.slug}`, locale),
        ghost: ep.companion ? "—" : ep.no,
      }))}
    />
  );
}
