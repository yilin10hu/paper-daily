import { useState } from 'react';

export function GrayExperiment() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="fr-gray" id="room-gray" aria-labelledby="room-gray-title">
      <div className="fr-section-label"><span>EXPERIMENT 003</span><span>一张关于亮度的便签</span></div>
      <h2 id="room-gray-title">同一块灰，两个下午</h2>
      <p className="fr-gray-lead">先只看中间的两个小方块。哪边看起来更亮？</p>
      <div className="fr-gray-samples" data-revealed={revealed} aria-hidden="true">
        <div className="fr-gray-field fr-gray-field--dark"><span className="fr-gray-swatch" /></div>
        <div className="fr-gray-field fr-gray-field--light"><span className="fr-gray-swatch" /></div>
      </div>
      <button type="button" aria-expanded={revealed} aria-controls="room-gray-answer"
        onClick={() => setRevealed(value => !value)}>
        {revealed ? '恢复不同背景' : '把背景调成一样'}
      </button>
      <div id="room-gray-answer" aria-live="polite">
        {revealed && <p>两个小方块从头到尾都是 <code>#808080</code>，变的只是背景。同一块灰放在深色背景上，往往比放在浅色背景上显得更亮。这叫同时亮度对比。</p>}
      </div>
    </section>
  );
}
