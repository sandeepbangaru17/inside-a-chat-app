import { useMemo, useState } from 'react'
import { Diagram } from '../../engine/Diagram'
import { defaults, normalise, presets, simulate, timerOptions, times, type AliceSaves, type BobAlso, type BobDoes, type ChatTimer, type CopyState, type Kind, type Settings, type To } from './whatif'
import { load, save } from '../../lib/storage'
import { BadgeChip } from '../../ui/StepPanel'
import { Segmented } from '../../ui/Segmented'
import { scrollBehavior } from '../../lib/motion'

const KEY = 'iaca.snap.whatif.v1'

const stateLabel: Record<CopyState, string> = {
  readable: 'viewable',
  stored: 'stored',
  locked: 'locked',
  gone: 'gone',
  none: 'no copy',
}

export function WhatIf() {
  const [s, setS] = useState<Settings>(() => {
    const saved = { ...defaults, ...load<Partial<Settings>>(KEY, {}) }
    // Stored settings may come from an older version of this page.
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
  const story = s.kind === 'story'

  return (
    <main className="page whatif">
      <span className="eyebrow">What if?</span>
      <h1 className="page-title">Change one thing, see where the copies end up</h1>
      <p className="lede">
        Alice sends Bob a snap, a chat or a Story. Flip the switches and the map shows every copy that still exists, on Snap’s
        servers, on phones and outside the app. <BadgeChip badge="model" />
      </p>

      <div className="wi-layout">
        <aside className="wi-controls" aria-label="Scenario settings">
          <Segmented<Kind>
            label="Alice sends"
            value={s.kind}
            onChange={(kind) => update({ kind })}
            options={[
              { value: 'snap', label: 'Snap' },
              { value: 'chat', label: 'Chat' },
              { value: 'story', label: 'Story' },
            ]}
          />
          <Segmented<To>
            label="To"
            value={s.to}
            onChange={(to) => update({ to })}
            options={[
              { value: 'bob', label: 'Bob', disabled: story },
              { value: 'group', label: 'Group (Bob + Carol)', disabled: story },
            ]}
            hint={story ? 'A Story goes to all her friends: here, Bob and Carol.' : undefined}
          />
          <Segmented<BobDoes>
            label="Bob"
            value={s.bob}
            onChange={(bob) => update({ bob })}
            options={[
              { value: 'never', label: story ? 'Doesn’t watch' : 'Never opens' },
              { value: 'opens', label: story ? 'Watches' : 'Opens' },
              { value: 'replays', label: 'Opens and replays', disabled: s.kind !== 'snap' },
            ]}
          />
          <Segmented<BobAlso>
            label="Bob also"
            value={s.also}
            onChange={(also) => update({ also })}
            options={[
              { value: 'nothing', label: 'Nothing' },
              { value: 'screenshot', label: 'Takes a screenshot', disabled: s.bob === 'never' },
              { value: 'save', label: 'Saves in chat', disabled: s.bob === 'never' || story },
              { value: 'film', label: 'Films it with another phone', disabled: s.bob === 'never' },
            ]}
          />
          <Segmented<ChatTimer>
            label="Chat delete setting"
            value={s.timer}
            onChange={(timer) => update({ timer })}
            options={timerOptions.map((o) => ({ value: o.value, label: o.label, disabled: s.kind !== 'chat' }))}
            hint={s.kind !== 'chat' ? 'Only applies to chats.' : undefined}
          />
          <Segmented<AliceSaves>
            label="Alice saves her copy to"
            value={s.saves}
            onChange={(saves) => update({ saves })}
            options={[
              { value: 'nothing', label: 'Nothing' },
              { value: 'memories', label: 'Memories', disabled: s.kind === 'chat' },
              { value: 'meo', label: 'My Eyes Only', disabled: s.kind === 'chat' },
            ]}
          />
          <fieldset className="wi-field">
            <legend>Time since sending</legend>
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
