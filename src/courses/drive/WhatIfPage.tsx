import { useMemo, useState } from 'react'
import { Diagram } from '../../engine/Diagram'
import { defaults, normalise, presets, simulate, times, WINDOW, type Also, type BobState, type CopyState, type Link, type Plan, type Settings, type Then } from './whatif'
import { load, save } from '../../lib/storage'
import { BadgeChip } from '../../ui/StepPanel'
import { Segmented } from '../../ui/Segmented'
import { scrollBehavior } from '../../lib/motion'

const KEY = 'iaca.drive.whatif.v1'

const stateLabel: Record<CopyState, string> = {
  readable: 'has a copy',
  stored: 'kept',
  locked: 'locked',
  gone: 'gone',
  none: 'no access',
}

export function WhatIf() {
  const [s, setS] = useState<Settings>(() => {
    const saved = { ...defaults, ...load<Partial<Settings>>(KEY, {}) }
    if (!(saved.time >= 0 && saved.time < times.length)) saved.time = defaults.time
    return normalise(saved)
  })
  const [replay, setReplay] = useState(0)
  const [preset, setPreset] = useState<string | null>(null)

  const update = (patch: Partial<Settings>, fromPreset: string | null = null) => {
    setS((prev) => {
      const next = normalise({ ...prev, ...patch })
      save(KEY, next)
      return next
    })
    setPreset(fromPreset)
    setReplay((r) => r + 1)
  }
  const out = useMemo(() => simulate(s), [s])

  return (
    <main className="page whatif">
      <span className="eyebrow">What if?</span>
      <h1 className="page-title">Where is my file?</h1>
      <p className="lede">
        Alice keeps a report in a folder she shares with Bob. Change one thing and the map shows every copy: on each laptop, in version
        history or deleted files, behind a shared link, and outside Dropbox altogether. <BadgeChip badge="model" />
      </p>

      <div className="wi-layout">
        <aside className="wi-controls" aria-label="Scenario settings">
          <Segmented<Plan>
            label="Alice’s plan"
            value={s.plan}
            onChange={(plan) => update({ plan })}
            options={[
              { value: 'basic', label: `Basic (${WINDOW.basic} days)` },
              { value: 'professional', label: `Professional (${WINDOW.professional})` },
              { value: 'advanced', label: `Advanced (${WINDOW.advanced})` },
            ]}
          />
          <Segmented<Then>
            label="Alice"
            value={s.then}
            onChange={(then) => update({ then })}
            options={[
              { value: 'nothing', label: 'Leaves it' },
              { value: 'edit', label: 'Edits it' },
              { value: 'delete', label: 'Deletes it' },
            ]}
          />
          <Segmented<BobState>
            label="Bob’s laptop"
            value={s.bob}
            onChange={(bob) => update({ bob })}
            options={[
              { value: 'online', label: 'Online' },
              { value: 'offline', label: 'Offline until tomorrow' },
              { value: 'edits', label: 'Offline, and he edits it too', disabled: s.then !== 'edit' },
            ]}
            hint={s.then !== 'edit' ? 'Two edits at once needs Alice to edit too.' : undefined}
          />
          <Segmented<Also>
            label="Earlier, Bob"
            value={s.also}
            onChange={(also) => update({ also })}
            options={[
              { value: 'nothing', label: 'Only used the shared folder' },
              { value: 'download', label: 'Saved a copy outside Dropbox' },
            ]}
          />
          <Segmented<Link>
            label="Carol, who has no account"
            value={s.link}
            onChange={(link) => update({ link })}
            options={[
              { value: 'none', label: 'Has nothing' },
              { value: 'link', label: 'Has a shared link' },
            ]}
          />
          <fieldset className="wi-field">
            <legend>Time since Alice’s change</legend>
            <input
              type="range"
              min={0}
              max={times.length - 1}
              step={1}
              value={s.time}
              onChange={(e) => update({ time: Number(e.target.value) })}
              aria-valuetext={times[s.time].label}
            />
            <div className="wi-range-label mono">{times[s.time].label}</div>
          </fieldset>
          <button className="btn" onClick={() => update(defaults)}>Reset</button>
        </aside>

        <section className="wi-result" aria-live="polite">
          <div className="metrics" aria-label="Metrics">
            {out.lesson.metrics.map((m) => (
              <div key={m} className="metric">
                <span className="metric-label">{m}</span>
                <span className="metric-value">{out.lesson.steps[0].scene.metrics?.[m] ?? '—'}</span>
              </div>
            ))}
          </div>
          <div className="canvas">
            <Diagram lesson={out.lesson} stepIndex={0} replay={replay} paused={false} />
          </div>

          <div className="wi-two">
            <div>
              <h2 className="wi-h">Where copies exist</h2>
              <table className="step-table wi-table">
                <tbody>
                  {out.places.map((p) => (
                    <tr key={p.id}>
                      <th scope="row">{p.label}</th>
                      <td><span className={`copy-pill ${p.state}`}>{stateLabel[p.state]}</span></td>
                      <td>{p.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h2 className="wi-h">What happened</h2>
              <ul className="wi-story">
                {out.story.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <h2 className="wi-h wi-presets-title">Try a scenario</h2>
      <div className="wi-presets">
        {presets.map((p) => (
          <button
            key={p.id}
            className={`wi-preset ${preset === p.id ? 'on' : ''}`}
            onClick={() => {
              update({ ...defaults, ...p.settings }, p.id)
              window.scrollTo({ top: 0, behavior: scrollBehavior() })
            }}
          >
            <strong>{p.title}</strong>
            <span>{p.blurb}</span>
          </button>
        ))}
      </div>
    </main>
  )
}
