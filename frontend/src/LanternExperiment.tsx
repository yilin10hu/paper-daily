import { useState } from 'react';

const lights = (() => {
  let seed = 1337;
  const next = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32;
  return Array.from({ length: 180 }, () => {
    const y = 2 * next() - 1;
    const angle = 2 * Math.PI * next();
    const r = Math.sqrt(1 - y * y);
    return [r * Math.cos(angle), y, r * Math.sin(angle)];
  });
})();

const stills = [134, 142].map(degrees => {
  const theta = degrees * Math.PI / 180;
  return lights.map(([x, y, z]) => ({
    x: 120 + 92 * (x * Math.cos(theta) + z * Math.sin(theta)),
    y: 120 - 92 * y,
    depth: -x * Math.sin(theta) + z * Math.cos(theta),
  }));
});

export function LanternExperiment() {
  const [frame, setFrame] = useState(0);
  const [cue, setCue] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const points = stills[frame];
  const a = points[53];
  const b = points[56];
  const near = flipped ? '菱形' : '圆形';
  const direction = flipped ? '左' : '右';
  return <section className="fr-lantern" id="room-lantern" aria-labelledby="lantern-title">
    <div className="fr-section-label"><span>04 — 灯影小实验</span><span>两帧 · 无需播放</span></div>
    <div className="fr-lantern-card">
      <div className="fr-lantern-copy">
        <p className="fr-lantern-kicker">A LANTERN IN TWO STILLS</p>
        <h2 id="lantern-title">灯笼往哪边转？</h2>
        <p>来回切换两帧。圆形标记往右，菱形往左。你觉得哪一侧离你更近？</p>
        <p className="fr-lantern-hint">两种转法能画出同一组灯点。远近提示改变亮度，不移动它们。</p>
      </div>
      <div className="fr-lantern-demo">
        <svg className="fr-lantern-stage" viewBox="0 0 240 240" role="img" aria-label={`灯笼第 ${frame + 1} 帧，圆形和菱形标出两颗灯`}>
          <rect width="240" height="240" rx="16" fill="#101c19"/>
          <circle cx="120" cy="120" r="96" fill="none" stroke="#546353"/>
          {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="1.15" fill={cue ? ((flipped ? -p.depth : p.depth) > 0 ? '#f0c29b' : '#8e7c60') : '#aaa78a'}/>)}
          <circle cx={a.x} cy={a.y} r="4" fill="none" stroke="#ffedcb" strokeWidth="1.5"/>
          <path d={`M ${b.x} ${b.y - 4.5} l 4.5 4.5 -4.5 4.5 -4.5 -4.5 Z`} fill="none" stroke="#ffedcb" strokeWidth="1.5"/>
        </svg>
        <div className="fr-lantern-controls">
          <button type="button" onClick={() => setFrame(i => 1 - i)}>切到第 {frame === 0 ? 2 : 1} 帧</button>
          <button type="button" aria-pressed={cue} onClick={() => setCue(v => !v)}>远近提示</button>
          <button type="button" onClick={() => { setFlipped(v => !v); setCue(true); }}>反过来看</button>
        </div>
        <p className="fr-lantern-status" role="status">第 {frame + 1} 帧 · {cue ? `把${near}看作近处，近处就往${direction}转。` : '没有指定哪一面在前。'}</p>
      </div>
    </div>
  </section>;
}

