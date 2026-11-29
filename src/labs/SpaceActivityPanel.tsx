import { lazy, Suspense, useState } from 'react'
import { Formula } from '../Formula.tsx'
import { spaceActivities, type SpaceActivity } from './space-activities.ts'

const SpaceViewport = lazy(() => import('./SpaceViewport.tsx').then(({ SpaceViewport }) => ({ default: SpaceViewport })))

export function SpaceActivityPanel({ name }: { name: SpaceActivity }) {
  const { title, legend, examples } = spaceActivities[name]
  const choices = Object.entries(examples)
  const anchor = 'spatial-' + name
  const [open, setOpen] = useState(() => window.location.hash === '#' + anchor)
  const [index, setIndex] = useState(0)
  const [azimuth, setAzimuth] = useState(30)
  const [elevation, setElevation] = useState(30)
  const [selected, { equation, result, shapes }] = choices[index]

  return <details id={anchor} className="reading spatial-lab" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary>{title}</summary>
    {open && <div className="spatial-lab-inner">
      <figure className="graph">
        <Suspense fallback={<p role="status">正在载入三维视图…</p>}>
          <SpaceViewport label={title + '：' + selected + '。' + result} shapes={shapes} azimuth={azimuth} elevation={elevation} />
        </Suspense>
        <figcaption className="course-plot-caption">红轴为 x，绿轴为 y，蓝轴为 z。{legend}</figcaption>
      </figure>
      <div className="course-lab-controls">
        <div className="demo-actions course-presets" role="group" aria-label={title + '情形'}>
          {choices.map(([choice], i) => <button key={choice} type="button" className="secondary-button"
            aria-pressed={index === i} onClick={() => setIndex(i)}>{choice}</button>)}
        </div>
        <label className="course-range">方位角 <span className="range-value" aria-hidden="true">{azimuth}°</span><input type="range" min="-180" max="180" step="5"
          value={azimuth} aria-valuetext={azimuth + ' 度'} onChange={(event) => setAzimuth(event.target.valueAsNumber)} /></label>
        <label className="course-range">仰角 <span className="range-value" aria-hidden="true">{elevation}°</span><input type="range" min="-75" max="75" step="5"
          value={elevation} aria-valuetext={elevation + ' 度'} onChange={(event) => setElevation(event.target.valueAsNumber)} /></label>
        <div className="composition-result" aria-live="polite"><Formula tex={equation} display /><p>{result}</p></div>
        <button type="button" className="secondary-button" onClick={() => { setIndex(0); setAzimuth(30); setElevation(30) }}>重置</button>
      </div>
    </div>}
  </details>
}
