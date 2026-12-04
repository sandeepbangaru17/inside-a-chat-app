import { useMemo, useState } from 'react'
import { Diagram } from '../../engine/Diagram'
import { defaults, normalise, presets, simulate, times, type Account, type Also, type CopyState, type Kind, type Settings, type Then, type Viewer } from './whatif'
import { load, save } from '../../lib/storage'
import { BadgeChip } from '../../ui/StepPanel'
import { Segmented } from '../../ui/Segmented'
import { scrollBehavior } from '../../lib/motion'

const KEY = 'iaca.photo.whatif.v1'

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
  const msg = s.kind === 'message'
  const story = s.kind === 'story' || s.kind === 'close'

  return (
    <main className="page whatif">
      <span className="eyebrow">What if?</span>
      <h1 className="page-title">Who can see it, and where are the copies?</h1>
      <p className="lede">
        Alice shares a post, a Story, a Reel or a message, and Bob looks. Change one thing and the map shows whether Bob sees it,
        what Instagram still keeps, and which copies are out of its reach. <BadgeChip badge="model" />
      </p>

      <div className="wi-layout">
        <aside className="wi-controls" aria-label="Scenario settings">
          <Segmented<Kind>
            label="Alice shares"
            value={s.kind}
            onChange={(kind) => update({ kind })}
            options={[
              { value: 'post', label: 'Photo post' },
              { value: 'story', label: 'Story' },
              { value: 'close', label: 'Story to Close Friends' },
              { value: 'reel', label: 'Reel' },
              { value: 'message', label: 'Message' },
            ]}
          />
          <Segmented<Account>
            label="Her account"
            value={s.account}
            onChange={(account) => update({ account })}
            options={[
              { value: 'public', label: 'Public' },
              { value: 'private', label: 'Private' },
            ]}
          />
          <Segmented<Viewer>
            label="Bob is"
            value={s.viewer}
            onChange={(viewer) => update({ viewer })}
            options={[
              { value: 'follower', label: s.kind === 'close' ? 'A follower on her list' : 'A follower' },
              { value: 'stranger', label: 'Not a follower' },
              { value: 'blocked', label: 'Someone she blocked', disabled: msg },
            ]}
            hint={msg ? 'Alice can’t message someone she has blocked.' : undefined}
          />
          <Segmented<Also>
            label="When Bob sees it, he"
            value={s.also}
            onChange={(also) => update({ also })}
            options={[
              { value: 'nothing', label: 'Just looks' },
              { value: 'screenshot', label: 'Takes a screenshot' },
              { value: 'share', label: 'Shares it with Carol', disabled: story || msg },
            ]}
            hint={story || msg ? 'Sharing here covers posts and Reels.' : undefined}
          />
          <Segmented<Then>
            label="Then Alice"
            value={s.then}
            onChange={(then) => update({ then })}
            options={[
              { value: 'nothing', label: 'Does nothing' },
              { value: 'archive', label: 'Archives it', disabled: story || msg },
              { value: 'delete', label: msg ? 'Unsends it' : 'Deletes it' },
              { value: 'edit', label: msg ? 'Edits it' : 'Edits the caption', disabled: story },
            ]}
          />
          <fieldset className="wi-field">
            <legend>Time since posting</legend>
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
