import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import './room.css';

type Phase = 'dawn' | 'day' | 'dusk' | 'night';

const PHASES: Record<Phase, { label: string; line: string }> = {
  dawn: { label: '清晨', line: '森林刚醒，茶还烫着，窗外的雪还没化。' },
  day: { label: '白天', line: '森林在房间里慢慢生活，年糕睡得很熟。' },
  dusk: { label: '黄昏', line: '壁炉点起来了，串灯一盏一盏亮。' },
  night: { label: '夜里', line: '圆窗外有星星和月亮，房间里留一盏灯。' },
};

function phaseOf(hour: number): Phase {
  if (hour >= 5 && hour < 8) return 'dawn';
  if (hour >= 8 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'dusk';
  return 'night';
}

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const BOOK_COLORS = ['#a8574a', '#7d8f69', '#c2a15c', '#5f7a72', '#96604f', '#8a9a5b', '#b5836a', '#6b7f5e'];

export function Room() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  const phase = phaseOf(now.getHours());
  const { label, line } = PHASES[phase];
  const hourAngle = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;
  const minuteAngle = (now.getMinutes() + now.getSeconds() / 60) * 6;

  const snow = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        cx: 430 + seeded(i, 1) * 340,
        cy: 90 + seeded(i, 2) * 330,
        r: 1.6 + seeded(i, 3) * 3.2,
        duration: 7 + seeded(i, 4) * 8,
        delay: -seeded(i, 5) * 14,
        drift: (seeded(i, 6) - 0.5) * 46,
        opacity: 0.4 + seeded(i, 7) * 0.6,
      })),
    [],
  );
  const stars = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        cx: 445 + seeded(i, 21) * 310,
        cy: 105 + seeded(i, 22) * 230,
        r: 1 + seeded(i, 23) * 1.8,
        delay: -seeded(i, 24) * 4,
      })),
    [],
  );
  const dust = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        cx: 120 + seeded(i, 31) * 1360,
        cy: 140 + seeded(i, 32) * 620,
        r: 1.4 + seeded(i, 33) * 2.4,
        duration: 13 + seeded(i, 34) * 16,
        delay: -seeded(i, 35) * 24,
      })),
    [],
  );
  const sparks = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        cx: 1035 + seeded(i, 41) * 110,
        cy: 735 - seeded(i, 42) * 40,
        r: 1.6 + seeded(i, 43) * 2.2,
        duration: 1.8 + seeded(i, 44) * 2.2,
        delay: -seeded(i, 45) * 4,
        drift: (seeded(i, 46) - 0.5) * 34,
      })),
    [],
  );
  const books = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        shelf: Math.floor(i / 14),
        x: 128 + (i % 14) * 17 + seeded(i, 51) * 3,
        h: 52 + seeded(i, 52) * 26,
        w: 11 + seeded(i, 53) * 6,
        color: BOOK_COLORS[i % BOOK_COLORS.length],
        lean: seeded(i, 54) > 0.86 ? -7 : 0,
      })),
    [],
  );
  const bulbs = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => {
        const t = i / 25;
        const x = 90 + t * 1420;
        const y = 118 + Math.sin(t * Math.PI * 3) * 26 + t * 8;
        return { x, y, delay: -seeded(i, 61) * 3.4, warm: i % 3 !== 1 };
      }),
    [],
  );

  return (
    <main
      className={`room room--${phase}`}
      id="room-shelf"
      aria-label="森林的房间：一间很大的木屋，森林在里面慢慢生活"
    >
      <span id="room-experiment" className="room__anchor" />
      <span id="room-scale" className="room__anchor" />
      <span id="room-gray" className="room__anchor" />
      <span id="room-lantern" className="room__anchor" />
      <span id="room-paper" className="room__anchor" />

      <svg
        className="room__scene"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="挑高木屋里，森林捧着热茶站在地毯上，年糕在壁炉边睡觉，圆窗外雪落松林"
      >
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="stop-wall-top" />
            <stop offset="1" className="stop-wall-bottom" />
          </linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a97c50" />
            <stop offset="1" stopColor="#7c5636" />
          </linearGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="stop-sky-top" />
            <stop offset="0.62" className="stop-sky-mid" />
            <stop offset="1" className="stop-sky-bottom" />
          </linearGradient>
          <radialGradient id="fireGlow" cx="0.5" cy="0.55" r="0.55">
            <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#ff9d4d" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ff7a2f" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe9bb" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffe9bb" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="woodDark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6e4a2f" />
            <stop offset="0.5" stopColor="#8a5f3c" />
            <stop offset="1" stopColor="#654328" />
          </linearGradient>
          <linearGradient id="woodLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c49a68" />
            <stop offset="1" stopColor="#9c7448" />
          </linearGradient>
          <radialGradient id="face" cx="0.42" cy="0.36" r="0.85">
            <stop offset="0" stopColor="#fff6e8" />
            <stop offset="0.7" stopColor="#f7e3c8" />
            <stop offset="1" stopColor="#eed3ae" />
          </radialGradient>
          <linearGradient id="overalls" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#93a97e" />
            <stop offset="1" stopColor="#71855c" />
          </linearGradient>
          <linearGradient id="hat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eed9a4" />
            <stop offset="1" stopColor="#d9b96f" />
          </linearGradient>
          <linearGradient id="sofa" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8b394" />
            <stop offset="1" stopColor="#7f8f6d" />
          </linearGradient>
          <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9a8d7d" />
            <stop offset="1" stopColor="#6f6255" />
          </linearGradient>
          <clipPath id="windowClip">
            <circle cx="600" cy="262" r="168" />
          </clipPath>
          <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id="soft2" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* 墙与地板 */}
        <rect x="0" y="0" width="1600" height="800" fill="url(#wall)" />
        {Array.from({ length: 17 }, (_, i) => (
          <line key={i} x1={i * 100} y1="0" x2={i * 100} y2="800" stroke="#00000014" strokeWidth="3" />
        ))}
        <polygon points="0,800 1600,800 1600,1000 0,1000" fill="url(#floor)" />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={-200 + i * 230} y1="1000" x2={260 + i * 150} y2="800" stroke="#00000022" strokeWidth="4" />
        ))}
        <line x1="0" y1="800" x2="1600" y2="800" stroke="#5d3f27" strokeWidth="8" />
        <polygon points="0,0 1600,0 1600,86 800,150 0,86" fill="#00000018" />
        <path d="M-20 92 L800 168 L1620 92" fill="none" stroke="url(#woodDark)" strokeWidth="30" strokeLinecap="round" />
        <path d="M120 0 L120 800 M1480 0 L1480 800" stroke="url(#woodDark)" strokeWidth="26" />
        <path d="M120 210 L330 92 M1480 210 L1270 92" stroke="url(#woodDark)" strokeWidth="18" strokeLinecap="round" />

        {/* 大圆窗 */}
        <g>
          <circle cx="600" cy="262" r="196" fill="#00000026" filter="url(#soft)" />
          <circle cx="600" cy="262" r="188" fill="url(#woodDark)" />
          <circle cx="600" cy="262" r="172" fill="#e8dcc4" />
          <g clipPath="url(#windowClip)">
            <rect x="420" y="82" width="360" height="360" fill="url(#sky)" />
            <g className="moon-stars">
              {stars.map((s, i) => (
                <circle key={i} className="star" cx={s.cx} cy={s.cy} r={s.r} fill="#fff7dd" style={{ animationDelay: `${s.delay}s` }} />
              ))}
              <circle cx="700" cy="158" r="30" fill="#fdf3d0" />
              <circle cx="688" cy="148" r="26" className="moon-shadow" />
            </g>
            <circle className="sun-halo" cx="690" cy="170" r="58" fill="#ffdf9e" opacity="0.35" filter="url(#soft)" />
            <circle className="sun" cx="690" cy="170" r="34" fill="#ffdf9e" />
            <path d="M420 340 Q520 258 620 322 T790 310 L790 450 L420 450 Z" className="hill-far" />
            <path d="M420 386 Q540 318 660 372 T790 366 L790 450 L420 450 Z" className="hill-near" />
            {[452, 500, 548, 648, 700, 748].map((x, i) => (
              <g key={i} transform={`translate(${x} ${352 + (i % 3) * 16})`}>
                <rect x="-4" y="34" width="8" height="22" fill="#5d4630" />
                <path d="M0 -58 L26 6 L12 6 L32 44 L-32 44 L-12 6 L-26 6 Z" className="pine" />
                <path d="M0 -58 L14 -22 L-14 -22 Z M-20 22 L20 22 L26 34 L-26 34 Z" fill="#ffffff" opacity="0.75" />
              </g>
            ))}
            <ellipse cx="600" cy="448" rx="210" ry="34" fill="#f4f7f2" />
            {snow.map((s, i) => (
              <circle
                key={i}
                className="snowflake"
                cx={s.cx}
                cy={s.cy}
                r={s.r}
                fill="#ffffff"
                opacity={s.opacity}
                style={{ animationDuration: `${s.duration}s`, animationDelay: `${s.delay}s`, '--drift': `${s.drift}px` } as CSSProperties}
              />
            ))}
            <rect x="420" y="82" width="360" height="360" className="window-tint" />
          </g>
          <path d="M600 94 L600 430 M432 262 L768 262" stroke="url(#woodDark)" strokeWidth="13" />
          <circle cx="600" cy="262" r="168" fill="none" stroke="#00000020" strokeWidth="4" />
          <g transform="translate(486 424)">
            <path d="M-26 0 L26 0 L19 34 L-19 34 Z" fill="#b06a4a" />
            <path d="M0 0 C-22 -26 -34 -20 -40 -38 M0 0 C-4 -30 6 -38 2 -56 M0 0 C20 -24 34 -18 42 -36" stroke="#6d8a58" strokeWidth="6" fill="none" strokeLinecap="round" />
            <circle cx="-40" cy="-40" r="9" fill="#86a76d" />
            <circle cx="2" cy="-58" r="10" fill="#77975f" />
            <circle cx="42" cy="-38" r="9" fill="#86a76d" />
          </g>
        </g>

        {/* 阁楼与楼梯 */}
        <g>
          <rect x="96" y="300" width="300" height="24" rx="8" fill="url(#woodDark)" />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={112 + i * 44} y="238" width="9" height="64" rx="4" fill="#7a5638" />
          ))}
          <rect x="96" y="230" width="300" height="13" rx="6" fill="url(#woodLight)" />
          <rect x="118" y="272" width="190" height="30" rx="14" fill="#e9dfc9" />
          <rect x="118" y="262" width="62" height="26" rx="12" fill="#f6efe0" />
          <path d="M176 272 Q250 254 308 272 L308 302 L176 302 Z" fill="#a8574a" opacity="0.88" />
          <circle cx="352" cy="272" r="17" fill="#c2a15c" />
          <path d="M352 255 q4 -14 16 -16 M352 255 q-4 -14 -16 -16" stroke="#7d8f69" strokeWidth="5" fill="none" strokeLinecap="round" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={330 + i * 8} y={348 + i * 62} width={118 - i * 4} height="17" rx="6" fill="url(#woodLight)" stroke="#00000018" />
          ))}
          <path d="M352 330 L470 720" stroke="url(#woodDark)" strokeWidth="13" strokeLinecap="round" />
        </g>

        {/* 书架与书桌 */}
        <g>
          <rect x="104" y="452" width="292" height="348" rx="14" fill="url(#woodDark)" />
          {[0, 1, 2].map((s) => (
            <g key={s}>
              <rect x="120" y={468 + s * 108} width="260" height="96" rx="6" fill="#3f2f20" opacity="0.55" />
              <rect x="112" y={560 + s * 108} width="276" height="14" rx="5" fill="url(#woodLight)" />
            </g>
          ))}
          {books.map((b, i) => (
            <rect
              key={i}
              x={b.x}
              y={560 + b.shelf * 108 - b.h}
              width={b.w}
              height={b.h}
              rx="3"
              fill={b.color}
              transform={b.lean ? `rotate(${b.lean} ${b.x} ${560 + b.shelf * 108})` : undefined}
            />
          ))}
          <circle cx="352" cy="522" r="15" fill="#c9a86a" />
          <rect x="330" y="628" width="44" height="30" rx="5" fill="#7d8f69" />
        </g>
        <g>
          <rect x="428" y="694" width="196" height="20" rx="8" fill="url(#woodLight)" />
          <path d="M448 714 L440 800 M604 714 L612 800" stroke="#7a5638" strokeWidth="14" strokeLinecap="round" />
          <rect x="486" y="656" width="76" height="40" rx="5" fill="#f2ead8" transform="rotate(-4 524 676)" />
          <path d="M498 668 h52 M498 680 h44" stroke="#b9a888" strokeWidth="4" strokeLinecap="round" />
          <circle cx="458" cy="622" r="86" fill="url(#lampGlow)" className="lamp-halo" />
          <path d="M458 694 L458 640" stroke="#5d4630" strokeWidth="9" strokeLinecap="round" />
          <path d="M424 642 L458 596 L492 642 Z" fill="#e5b95f" />
          <ellipse cx="458" cy="642" rx="34" ry="8" fill="#c99a3f" />
          <ellipse cx="458" cy="696" rx="26" ry="7" fill="#5d4630" />
        </g>

        {/* 挂钟 */}
        <g transform="translate(880 300)">
          <circle r="58" fill="#00000022" filter="url(#soft2)" cy="5" />
          <circle r="56" fill="url(#woodDark)" />
          <circle r="46" fill="#f6efe0" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <circle key={i} cx={Math.sin(a) * 38} cy={-Math.cos(a) * 38} r={i % 3 === 0 ? 3.4 : 2} fill="#8a6d4a" />;
          })}
          <line x1="0" y1="0" x2="0" y2="-25" stroke="#4c3823" strokeWidth="7" strokeLinecap="round" transform={`rotate(${hourAngle})`} />
          <line x1="0" y1="0" x2="0" y2="-37" stroke="#4c3823" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${minuteAngle})`} />
          <circle r="5" fill="#a8574a" />
        </g>

        {/* 挂画 */}
        <g transform="translate(1012 252)">
          <rect x="-64" y="-82" width="128" height="164" rx="8" fill="url(#woodDark)" />
          <rect x="-52" y="-70" width="104" height="140" rx="4" fill="#dfe7d8" />
          <circle cx="24" cy="-38" r="17" fill="#e8c87a" />
          <path d="M-52 44 Q-16 -6 14 30 T52 18 L52 70 L-52 70 Z" fill="#8aa873" />
          <path d="M-30 58 l12 -34 12 34 M8 62 l10 -28 10 28" stroke="#5f7a4e" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>

        {/* 厨房小角 */}
        <g>
          <rect x="1268" y="430" width="252" height="16" rx="7" fill="url(#woodLight)" />
          {[1300, 1362, 1424].map((x, i) => (
            <g key={i}>
              <rect x={x} y={386 - (i % 2) * 12} width="34" height={44 + (i % 2) * 12} rx="7" fill={['#c9a86a', '#a8b394', '#b5836a'][i]} />
              <rect x={x + 4} y={378 - (i % 2) * 12} width="26" height="10" rx="4" fill="#7a5638" />
            </g>
          ))}
          <rect x="1252" y="640" width="284" height="26" rx="9" fill="url(#woodLight)" />
          <rect x="1266" y="666" width="256" height="134" rx="10" fill="#7f8f6d" />
          <path d="M1394 666 L1394 800" stroke="#00000022" strokeWidth="5" />
          <circle cx="1376" cy="730" r="6" fill="#e8dcc4" />
          <circle cx="1412" cy="730" r="6" fill="#e8dcc4" />
          <g transform="translate(1330 640)">
            <path d="M-34 0 Q-38 -44 0 -48 Q38 -44 34 0 Z" fill="#b9c0bb" />
            <path d="M34 -26 L58 -44 L62 -32 L40 -14 Z" fill="#9aa39c" />
            <path d="M-24 -46 Q0 -72 24 -46" stroke="#6f7a72" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path className="steam" d="M52 -52 q6 -14 -2 -26 q-7 -11 0 -24" stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.75" />
          </g>
          <ellipse cx="1452" cy="630" rx="40" ry="12" fill="#e9dfc9" />
          <circle cx="1436" cy="618" r="14" fill="#d98a4a" />
          <circle cx="1462" cy="614" r="15" fill="#c96f3f" />
          <circle cx="1450" cy="602" r="13" fill="#e09a55" />
        </g>

        {/* 石头壁炉 */}
        <g>
          <ellipse cx="1092" cy="812" rx="190" ry="26" fill="#00000030" filter="url(#soft)" />
          <path d="M952 800 L952 520 Q952 452 1024 452 L1160 452 Q1232 452 1232 520 L1232 800 Z" fill="url(#stone)" />
          {[
            [986, 500, 62, 40], [1062, 492, 70, 44], [1146, 502, 58, 38],
            [978, 560, 54, 42], [1158, 562, 52, 42], [972, 700, 56, 44], [1156, 702, 54, 42],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="17" fill="#ffffff" opacity="0.13" />
          ))}
          <rect x="928" y="428" width="328" height="34" rx="12" fill="url(#woodDark)" />
          <g transform="translate(986 428)">
            <circle cx="0" cy="-48" r="26" fill="url(#lampGlow)" className="lamp-halo" />
            <rect x="-9" y="-38" width="18" height="38" rx="5" fill="#f2ead8" />
            <ellipse className="candle-flame" cx="0" cy="-48" rx="6" ry="11" fill="#ffb84d" />
          </g>
          <g transform="translate(1188 414)">
            <ellipse rx="17" ry="22" fill="#8a5a36" />
            <path d="M-14 -8 Q0 2 14 -8 M-15 4 Q0 14 15 4 M-11 15 Q0 23 11 15" stroke="#65401f" strokeWidth="4" fill="none" />
          </g>
          <path d="M1018 800 L1018 640 Q1018 566 1092 566 Q1166 566 1166 640 L1166 800 Z" fill="#2b1d12" />
          <ellipse cx="1092" cy="716" rx="128" ry="112" fill="url(#fireGlow)" className="fire-glow" />
          <g className="flames">
            <path className="flame flame--outer" d="M1092 770 C1036 716 1044 652 1076 606 C1084 640 1098 648 1104 618 C1140 664 1148 720 1092 770 Z" fill="#f07830" opacity="0.92" />
            <path className="flame flame--mid" d="M1092 772 C1056 730 1062 678 1086 644 C1094 668 1104 672 1110 650 C1132 688 1128 734 1092 772 Z" fill="#ffa63f" />
            <path className="flame flame--inner" d="M1092 774 C1068 746 1072 708 1090 684 C1100 700 1108 706 1112 692 C1122 722 1116 752 1092 774 Z" fill="#ffd97a" />
          </g>
          <g stroke="#5d3a1e" strokeWidth="17" strokeLinecap="round">
            <line x1="1036" y1="778" x2="1146" y2="758" />
            <line x1="1044" y1="756" x2="1140" y2="782" stroke="#6e4525" />
          </g>
          {sparks.map((s, i) => (
            <circle
              key={i}
              className="spark"
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              fill="#ffc46b"
              style={{ animationDuration: `${s.duration}s`, animationDelay: `${s.delay}s`, '--drift': `${s.drift}px` } as CSSProperties}
            />
          ))}
          <rect x="1002" y="788" width="180" height="16" rx="8" fill="#57493c" />
        </g>

        {/* 地毯 */}
        <g>
          <ellipse cx="760" cy="884" rx="430" ry="86" fill="#b5836a" />
          <ellipse cx="760" cy="884" rx="386" ry="72" fill="#c79a7d" />
          <ellipse cx="760" cy="884" rx="322" ry="56" fill="#a8b394" />
          <ellipse cx="760" cy="884" rx="252" ry="42" fill="#e9dfc9" />
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * Math.PI * 2;
            return <circle key={i} cx={760 + Math.cos(a) * 356} cy={884 + Math.sin(a) * 64} r="6" fill="#8a5a44" opacity="0.65" />;
          })}
        </g>

        {/* 沙发 */}
        <g>
          <ellipse cx="560" cy="822" rx="196" ry="24" fill="#0000002c" filter="url(#soft)" />
          <rect x="398" y="612" width="324" height="150" rx="46" fill="url(#sofa)" />
          <rect x="424" y="636" width="128" height="104" rx="30" fill="#ffffff" opacity="0.14" />
          <rect x="568" y="636" width="128" height="104" rx="30" fill="#ffffff" opacity="0.1" />
          <rect x="382" y="676" width="72" height="128" rx="32" fill="#7f8f6d" />
          <rect x="666" y="676" width="72" height="128" rx="32" fill="#7f8f6d" />
          <rect x="438" y="726" width="244" height="62" rx="28" fill="#93a67f" />
          <rect x="470" y="668" width="74" height="74" rx="20" fill="#c2a15c" transform="rotate(-8 507 705)" />
          <rect x="588" y="672" width="70" height="70" rx="20" fill="#a8574a" transform="rotate(7 623 707)" />
          <path d="M452 788 L446 824 M668 788 L674 824" stroke="#6e4a2f" strokeWidth="13" strokeLinecap="round" />
        </g>

        {/* 给朋友的小椅子 */}
        <g transform="translate(1268 806)">
          <ellipse cx="0" cy="66" rx="86" ry="15" fill="#0000002c" filter="url(#soft2)" />
          <path d="M-52 -96 L-44 8 M52 -96 L44 8" stroke="#7a5638" strokeWidth="15" strokeLinecap="round" />
          <path d="M-50 -70 Q0 -88 50 -70 M-47 -34 Q0 -50 47 -34" stroke="#8a6544" strokeWidth="12" fill="none" strokeLinecap="round" />
          <rect x="-66" y="0" width="132" height="24" rx="11" fill="url(#woodLight)" />
          <path d="M-50 24 L-58 68 M50 24 L58 68" stroke="#7a5638" strokeWidth="13" strokeLinecap="round" />
          <g transform="translate(0 -8)">
            <rect x="-17" y="-24" width="34" height="26" rx="8" fill="#f2ead8" />
            <path d="M17 -16 q18 3 0 15" stroke="#e2d4b8" strokeWidth="6" fill="none" />
            <path className="steam" d="M-5 -32 q5 -12 -1 -22 M7 -32 q5 -12 -1 -22" stroke="#ffffff" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.8" />
          </g>
        </g>

        {/* 大植物 */}
        <g transform="translate(1452 800)">
          <path d="M-44 0 L44 0 L34 74 L-34 74 Z" fill="#a85f42" />
          <rect x="-48" y="-14" width="96" height="20" rx="8" fill="#b96f4e" />
          {[-52, -30, -8, 16, 40].map((dx, i) => (
            <path key={i} d={`M0 -10 Q${dx} ${-90 - i * 14} ${dx * 1.7} ${-168 - (i % 3) * 34}`} stroke="#5f7f4c" strokeWidth="9" fill="none" strokeLinecap="round" />
          ))}
          {[[-88, -176], [-48, -216], [-6, -238], [34, -208], [72, -168]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="30" ry="15" fill={i % 2 ? '#77975f' : '#86a76d'} transform={`rotate(${x * 0.5} ${x} ${y})`} />
          ))}
        </g>

        {/* 串灯 */}
        <path d="M90 104 Q800 196 1510 112" fill="none" stroke="#00000030" strokeWidth="3.5" />
        {bulbs.map((b, i) => (
          <g key={i}>
            <line x1={b.x} y1={b.y - 12} x2={b.x} y2={b.y} stroke="#00000040" strokeWidth="3" />
            <circle cx={b.x} cy={b.y + 6} r="17" fill="url(#lampGlow)" className="bulb-halo" style={{ animationDelay: `${b.delay}s` }} />
            <circle cx={b.x} cy={b.y + 6} r="6.5" fill={b.warm ? '#ffd98c' : '#cfe3c0'} className="bulb" style={{ animationDelay: `${b.delay}s` }} />
          </g>
        ))}

        {/* 猫年糕 */}
        <g className="cat" transform="translate(952 856)">
          <ellipse cx="0" cy="34" rx="96" ry="17" fill="#0000002c" filter="url(#soft2)" />
          <path d="M74 18 Q122 8 116 -26" stroke="#e8c9a0" strokeWidth="17" fill="none" strokeLinecap="round" />
          <path d="M108 -22 l10 8 M114 -10 l11 5" stroke="#c79a6b" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="0" cy="8" rx="84" ry="40" fill="#f3ddba" />
          <path d="M-40 -24 q10 16 4 34 M-6 -30 q10 18 4 40 M28 -26 q9 15 4 32" stroke="#dfb98a" strokeWidth="8" fill="none" strokeLinecap="round" />
          <circle cx="-72" cy="-4" r="35" fill="#f7e6c8" />
          <path d="M-98 -30 L-92 -56 L-72 -38 M-58 -38 L-42 -56 L-38 -28" fill="#f3ddba" stroke="#dfb98a" strokeWidth="4" strokeLinejoin="round" />
          <path d="M-92 -34 l3 -12 9 8 M-50 -36 l8 -10 2 13" fill="#e8a7a0" />
          <path d="M-88 -4 q7 6 14 0 M-62 -4 q7 6 14 0" stroke="#7a5a3a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M-72 6 q4 4 8 0" stroke="#c97f72" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="-94" cy="8" rx="9" ry="6" fill="#f2b8a6" opacity="0.8" />
          <text x="-118" y="-58" className="zzz">z</text>
          <text x="-100" y="-82" className="zzz zzz--2">z</text>
        </g>

        {/* 森林本人 */}
        <g className="forest" transform="translate(764 858)">
          <ellipse cx="0" cy="46" rx="104" ry="19" fill="#00000033" filter="url(#soft2)" />
          <path d="M-44 -64 L-48 28 M44 -64 L48 28" stroke="#71855c" strokeWidth="37" strokeLinecap="round" />
          <ellipse cx="-52" cy="40" rx="30" ry="14" fill="#8a5a36" />
          <ellipse cx="52" cy="40" rx="30" ry="14" fill="#8a5a36" />
          <path d="M-72 -196 Q-78 -70 -58 -44 Q0 -26 58 -44 Q78 -70 72 -196 Q36 -216 0 -216 Q-36 -216 -72 -196 Z" fill="url(#overalls)" />
          <rect x="-46" y="-196" width="92" height="86" rx="18" fill="#f6efe0" />
          <path d="M-46 -196 L-30 -196 L-30 -110 L-46 -110 Z M30 -196 L46 -196 L46 -110 L30 -110 Z" fill="#7d9266" />
          <circle cx="-30" cy="-104" r="7" fill="#c2a15c" />
          <circle cx="30" cy="-104" r="7" fill="#c2a15c" />
          <rect x="-30" y="-96" width="60" height="48" rx="12" fill="#7d9266" />
          <path d="M-30 -82 h60" stroke="#647550" strokeWidth="5" />
          <path d="M-62 -204 L64 -58" stroke="#8a5a36" strokeWidth="13" strokeLinecap="round" />
          <g transform="translate(70 -44) rotate(14)">
            <ellipse rx="27" ry="34" fill="#96603a" />
            <path d="M-22 -14 Q0 -2 22 -14 M-25 2 Q0 15 25 2 M-20 18 Q0 29 20 18" stroke="#6e4525" strokeWidth="5.5" fill="none" />
            <path d="M0 -34 q3 -13 15 -17" stroke="#6d8a58" strokeWidth="6" fill="none" strokeLinecap="round" />
          </g>
          <path d="M-68 -188 Q-104 -128 -52 -104" stroke="#f6efe0" strokeWidth="34" fill="none" strokeLinecap="round" />
          <path d="M68 -188 Q104 -128 52 -104" stroke="#f6efe0" strokeWidth="34" fill="none" strokeLinecap="round" />
          <g transform="translate(0 -104)">
            <rect x="-34" y="-26" width="68" height="50" rx="15" fill="#fdf8ec" />
            <ellipse cx="0" cy="-26" rx="34" ry="9" fill="#d9a05f" />
            <path d="M34 -14 q26 5 0 26" stroke="#e8dcc4" strokeWidth="9" fill="none" />
            <circle cx="-36" cy="2" r="15" fill="#f7e3c8" />
            <circle cx="36" cy="2" r="15" fill="#f7e3c8" />
            <path className="steam" d="M-12 -42 q7 -15 -1 -28 q-7 -12 0 -25 M13 -42 q7 -15 -1 -28 q-7 -12 0 -25" stroke="#ffffff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" />
          </g>
          <circle cx="0" cy="-292" r="88" fill="url(#face)" />
          <ellipse cx="-58" cy="-262" rx="19" ry="12" fill="#f2a58e" opacity="0.75" />
          <ellipse cx="58" cy="-262" rx="19" ry="12" fill="#f2a58e" opacity="0.75" />
          <path d="M-40 -292 q11 -12 22 0 M18 -292 q11 -12 22 0" stroke="#5d4630" strokeWidth="6.5" fill="none" strokeLinecap="round" />
          <path d="M-13 -262 Q0 -250 13 -262" stroke="#b06a52" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M-84 -318 Q-92 -252 -70 -232 M84 -318 Q92 -252 70 -232" stroke="#c9a06a" strokeWidth="15" fill="none" strokeLinecap="round" opacity="0.8" />
          <path d="M-62 -348 Q-56 -416 0 -420 Q56 -416 62 -348 Q0 -332 -62 -348 Z" fill="url(#hat)" />
          <path d="M-62 -356 Q0 -340 62 -356 L62 -338 Q0 -322 -62 -338 Z" fill="#93a97e" />
          <ellipse cx="0" cy="-340" rx="128" ry="27" fill="url(#hat)" />
          <ellipse cx="0" cy="-346" rx="128" ry="25" fill="#f2dfae" />
          <path d="M-118 -344 Q0 -322 118 -344" stroke="#c9a85e" strokeWidth="4" fill="none" opacity="0.7" />
          <g transform="translate(74 -368)">
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <ellipse
                  key={i}
                  cx={Math.cos(a) * 14}
                  cy={Math.sin(a) * 14}
                  rx="11"
                  ry="6.5"
                  fill="#ffffff"
                  transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 14} ${Math.sin(a) * 14})`}
                />
              );
            })}
            <circle r="8.5" fill="#f2c14e" />
          </g>
          <g transform="translate(-78 -362) rotate(-32)" stroke="#6d8a58" strokeLinecap="round">
            <path d="M0 0 Q-6 -34 4 -64" strokeWidth="5" fill="none" />
            {[-14, -28, -42, -54].map((y, i) => (
              <path key={i} d={`M${-y / 8} ${y} q-20 -4 -28 -18 M${-y / 8} ${y} q20 -4 28 -18`} strokeWidth="4.5" fill="none" />
            ))}
          </g>
        </g>

        {dust.map((d, i) => (
          <circle
            key={i}
            className="dust"
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            fill="#fff3d6"
            style={{ animationDuration: `${d.duration}s`, animationDelay: `${d.delay}s` }}
          />
        ))}
        <rect x="0" y="0" width="1600" height="1000" className="phase-wash" />
        <ellipse cx="1092" cy="700" rx="330" ry="260" fill="url(#fireGlow)" className="room-firewash" />
      </svg>

      <footer className="room__caption">
        <span>森林的房间</span>
        <span className="room__dot" aria-hidden="true">·</span>
        <span>
          {label}，{line}
        </span>
      </footer>
    </main>
  );
}
