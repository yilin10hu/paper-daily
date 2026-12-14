import { useState } from 'react';

const corners = [[86, 43, 0], [234, 43, 90], [234, 177, 180], [86, 177, 270]];
const disk = 'M0 0 L32 0 A32 32 0 1 0 0 32 Z';

export function PaperExperiment() {
  const [outward, setOutward] = useState(false);
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="fr-paper" id="room-paper" aria-labelledby="paper-title">
      <div className="fr-section-label"><span>05 — 纸上小实验</span><span>四个缺口 · 一张空桌</span></div>
      <div className="fr-paper-card">
        <div className="fr-paper-copy">
          <p className="fr-paper-kicker">THE UNPAINTED RECTANGLE</p>
          <h2 id="paper-title">桌上有一张<br/>没画的纸？</h2>
          <p>看一眼四个缺口围住的地方。那里像是铺了一张纸吗？试试只把缺口转开，别挪动它们。</p>
        </div>
        <div className="fr-paper-demo">
          <svg className="fr-paper-stage" viewBox="0 0 320 220" role="img"
            aria-label={outward ? '四个墨绿色圆盘，缺口朝外' : '四个墨绿色圆盘，缺口朝内'}>
            <rect width="320" height="220" fill="#eee7cf"/>
            {corners.map(([x, y, angle]) => (
              <path key={angle} d={disk} fill="#365347" data-paper-disk=""
                transform={`translate(${x} ${y}) rotate(${angle + (outward ? 180 : 0)})`}/>
            ))}
          </svg>
          <div className="fr-paper-controls">
            <button type="button" onClick={() => setOutward(v => !v)}>
              {outward ? '把缺口转回来' : '把缺口转开'}
            </button>
            <button type="button" aria-expanded={revealed} aria-controls="paper-reveal"
              onClick={() => setRevealed(v => !v)}>看图里画了什么</button>
          </div>
          <p className="fr-paper-status" role="status">{outward ? '缺口朝外。四个圆盘还在原处。' : '缺口朝内。'}</p>
          <div className="fr-paper-reveal" id="paper-reveal" hidden={!revealed}>
            <strong>画上去的只有四个带缺口的圆。</strong>
            <p>中间没有填色，也没有画边。缺口朝内时，对齐的边缘可以让我们看见一张并没有画出来的纸。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
