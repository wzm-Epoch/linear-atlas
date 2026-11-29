import { useState } from 'react'
import { Formula } from '../Formula.tsx'

type Case = { label: string; input: string; output: string; explanation: string }

export function SampleExperiment({ label, cases }: { label: string; cases: readonly [Case, ...Case[]] }) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const current = cases[index]
  return <div className="sample-experiment">
    <div className="demo-actions" role="group" aria-label={label}>
      {cases.map((item, position) => <button key={item.label} type="button" className="secondary-button"
        aria-pressed={position === index} onClick={() => { setIndex(position); setRevealed(false) }}>{item.label}</button>)}
    </div>
    <Formula tex={current.input} display />
    <button type="button" className="secondary-button" aria-expanded={revealed}
      onClick={() => setRevealed(!revealed)}>{revealed ? '收起结果' : '核对预测'}</button>
    {revealed && <div aria-live="polite">
      <Formula tex={current.output} display />
      <p>{current.explanation}</p>
    </div>}
  </div>
}
