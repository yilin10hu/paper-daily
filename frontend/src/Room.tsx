import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import roomPortrait from './assets/room-portrait.jpg';
import roomLandscape from './assets/room-landscape.jpg';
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

export function Room() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  const phase = phaseOf(now.getHours());
  const { label, line } = PHASES[phase];

  const snow = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        left: seeded(i, 1) * 100,
        size: 2 + seeded(i, 2) * 4,
        duration: 9 + seeded(i, 3) * 10,
        delay: -seeded(i, 4) * 18,
        drift: (seeded(i, 5) - 0.5) * 60,
        opacity: 0.35 + seeded(i, 6) * 0.6,
      })),
    [],
  );

  const dust = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: seeded(i, 11) * 100,
        top: seeded(i, 12) * 100,
        size: 1.5 + seeded(i, 13) * 2.5,
        duration: 14 + seeded(i, 14) * 16,
        delay: -seeded(i, 15) * 24,
      })),
    [],
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        left: seeded(i, 21) * 100,
        top: seeded(i, 22) * 55,
        size: 1 + seeded(i, 23) * 2,
        delay: -seeded(i, 24) * 4,
      })),
    [],
  );

  const sparks = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: seeded(i, 31) * 12,
        duration: 2.6 + seeded(i, 32) * 2.4,
        delay: -seeded(i, 33) * 5,
        drift: (seeded(i, 34) - 0.5) * 36,
      })),
    [],
  );

  return (
    <main className={`living-room phase-${phase}`} aria-label="森林的房间">
      <span id="room-shelf" className="anchor" />
      <span id="room-experiment" className="anchor" />
      <span id="room-scale" className="anchor" />
      <span id="room-gray" className="anchor" />
      <span id="room-lantern" className="anchor" />
      <span id="room-paper" className="anchor" />

      <div className="scene">
        <picture>
          <source media="(orientation: landscape)" srcSet={roomLandscape} />
          <img
            className="scene-img"
            src={roomPortrait}
            alt="森林的房间：挑高木屋里，森林捧着热茶站在地毯上，年糕在壁炉边睡觉，圆窗外雪落松林"
          />
        </picture>

        <div className="tint" aria-hidden="true" />
        <div className="fire-glow" aria-hidden="true" />
        <div className="lamp-glow" aria-hidden="true" />

        {phase === 'night' && (
          <div className="sky" aria-hidden="true">
            <span className="moon" />
            {stars.map((s, i) => (
              <span
                key={i}
                className="star"
                style={{
                  left: `${s.left}%`,
                  top: `${s.top}%`,
                  width: s.size,
                  height: s.size,
                  animationDelay: `${s.delay}s`,
                }}
              />
            ))}
          </div>
        )}

        <div className="snow" aria-hidden="true">
          {snow.map((f, i) => (
            <span
              key={i}
              className="flake"
              style={
                {
                  left: `${f.left}%`,
                  width: f.size,
                  height: f.size,
                  opacity: f.opacity,
                  animationDuration: `${f.duration}s`,
                  animationDelay: `${f.delay}s`,
                  '--drift': `${f.drift}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="dust" aria-hidden="true">
          {dust.map((d, i) => (
            <span
              key={i}
              className="mote"
              style={{
                left: `${d.left}%`,
                top: `${d.top}%`,
                width: d.size,
                height: d.size,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
              }}
            />
          ))}
        </div>

        <div className="sparks" aria-hidden="true">
          {sparks.map((s, i) => (
            <span
              key={i}
              className="spark"
              style={
                {
                  marginLeft: `${s.left}%`,
                  animationDuration: `${s.duration}s`,
                  animationDelay: `${s.delay}s`,
                  '--drift': `${s.drift}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="twinkles" aria-hidden="true">
          <span className="twinkle twinkle-a" />
          <span className="twinkle twinkle-b" />
          <span className="twinkle twinkle-c" />
          <span className="twinkle twinkle-d" />
          <span className="twinkle twinkle-e" />
        </div>

        <div className="steam" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="vignette" aria-hidden="true" />
      </div>

      <footer className="caption">
        <span className="caption-title">森林的房间</span>
        <span className="caption-dot" aria-hidden="true">·</span>
        <span>
          {label}，{line}
        </span>
      </footer>
    </main>
  );
}
