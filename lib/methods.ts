/* "새로운 방법론 / New Approach to the Game" — the third door of /kpi-lab (2026-12-23).
   Methods only: a problem in the match → the sequence that solves it → what the
   players agree to do. Metrics belong in the Lab, definitions in Tactical terms. */
type L = { en: string; ko: string };
export type Method = { href: string; problem: L; name: L; short: L; tags: { en: readonly string[]; ko: readonly string[] }; thumb: string;
  /** true → one-screen page at /kpi-lab/methods/[id], HTML in /public/methods/<id>(.ko).html */
  sheet?: boolean };

export const METHODS: readonly Method[] = [
  {
    href: "/kpi-lab/methods/jump-pass",
    problem: { en: "v a man-to-man high press", ko: "맨마킹 전방 압박을 만났을 때" },
    name: { en: "The Jump Pass", ko: "점프 패스" },
    short: {
      en: "Skip the 6's line, find the striker, and make the centre-back choose. If he follows, go behind him. If he stays, go at him.",
      ko: "6번이 있는 줄을 건너뛰어 스트라이커에게 주고, 센터백에게 선택을 강요한다. 따라오면 등 뒤로, 남으면 앞으로 간다.",
    },
    tags: { en: ["Build-up", "Third man", "Counter-press"], ko: ["빌드업", "제3자", "카운터 프레싱"] },
    thumb: "lab-jump-pass",
  },
  {
    href: "/kpi-lab/methods/chained-post-play",
    problem: { en: "v a press, and v a deep block", ko: "압박과 딥블록, 두 상황 모두" },
    name: { en: "Chained Post-Play", ko: "연쇄적 포스트 플레이" },
    short: {
      en: "Two pivots move at once. If they close one, we play the other, and the ball comes back first time to a 6 who already faces forward.",
      ko: "두 기점이 동시에 움직인다. 하나를 막으면 다른 하나로 가고, 공은 원터치로 앞을 보는 3선에게 온다.",
    },
    tags: { en: ["Two pivots", "Third man", "Build-up"], ko: ["두 기점", "제3자", "빌드업"] },
    thumb: "mt-chained-post-play", sheet: true,
  },
  {
    href: "/kpi-lab/methods/pre-half-space",
    problem: { en: "when the half-space is shut", ko: "하프스페이스가 닫혔을 때" },
    name: { en: "The Pre-Half Space", ko: "프리 하프스페이스" },
    short: {
      en: "Our best passer receives one step earlier, beside the touchline, facing forward. Then he runs again.",
      ko: "킥이 가장 좋은 선수가 한 단계 앞, 터치라인 옆에서 앞을 보고 받는다. 그리고 주고 나서 다시 뛴다.",
    },
    tags: { en: ["Space", "Second run"], ko: ["공간", "2차 침투"] },
    thumb: "mt-pre-half-space", sheet: true,
  },
  {
    href: "/kpi-lab/methods/into-the-trap",
    problem: { en: "v a mid-block with a trap", ko: "미들블록이 함정을 놓았을 때" },
    name: { en: "Into the Trap", ko: "트랩 안으로" },
    short: {
      en: "Play into the trap on purpose, get out with a first-time lateral pass, and go to the 1v1 on the far side.",
      ko: "일부러 함정 안으로 넣고, 원터치 횡패스로 빠져나와, 반대편의 1대1로 간다.",
    },
    tags: { en: ["Lateral pass", "Overload to isolation"], ko: ["횡패스", "오버로드 → 고립"] },
    thumb: "mt-into-the-trap", sheet: true,
  },
  {
    href: "/kpi-lab/methods/gegenpress-to-mid-block",
    problem: { en: "when we lose the ball", ko: "공을 잃었을 때" },
    name: { en: "From Gegenpress to Mid-Block Trap", ko: "게겐프레싱에서 미들블록 트랩으로" },
    short: {
      en: "For 7 seconds the nearest man presses at once. If we have not won it, we stop, drop into a mid-block and set a trap.",
      ko: "7초 동안 가장 가까운 선수부터 바로 압박한다. 못 뺏으면 멈추고, 미들블록으로 모여 함정을 놓는다.",
    },
    tags: { en: ["7 seconds", "Mid-block", "Trap"], ko: ["7초", "미들블록", "트랩"] },
    thumb: "mt-gegenpress-to-mid-block", sheet: true,
  },
  {
    href: "/kpi-lab/methods/structural-zone-covering",
    problem: { en: "when the press leaves space behind", ko: "압박이 자리를 비웠을 때" },
    name: { en: "Structural Zone Covering", ko: "구조적 존 커버링" },
    short: {
      en: "The space a man-marking press leaves behind is filled by the side without the ball, as a structure, so the opponent never gets the switch.",
      ko: "맨마킹 압박이 비운 자리를 공이 없는 쪽이 구조로 메운다. 상대에게 반대 전환을 허락하지 않는다.",
    },
    tags: { en: ["Switch denial", "3-2 core"], ko: ["전환 차단", "3-2 코어"] },
    thumb: "lab-structural-zone-covering",
  },
  {
    href: "/kpi-lab/methods/growing-a-signature-move",
    problem: { en: "when a player must beat his marker alone", ko: "맨마킹 앞에서 혼자 벗어나야 할 때" },
    name: { en: "Growing a Signature Move", ko: "시그니처 무브 기르기" },
    short: {
      en: "Teach everyone the same three things: what to look at, how to open up, where the ball arrives. Leave the fourth, the move itself, to the player.",
      ko: "무엇을 보고, 몸을 어떻게 열고, 공이 어디에 오는지는 똑같이 가르친다. 마지막 동작은 선수에게 남긴다.",
    },
    tags: { en: ["Youth", "1v1"], ko: ["유소년", "1대1"] },
    thumb: "mt-growing-a-signature-move", sheet: true,
  },
];

export const methodId = (m: Method) => m.href.split("/").pop()!;
