import { useMemo, useState, type ReactNode } from 'react'
import { Diagram } from '../engine/Diagram'
import { defaults, disappearingOptions, presets, simulate, times, type Action, type Chat, type CopyState, type MsgKind, type Settings } from '../courses/chat/whatif'
import { load, save } from '../lib/storage'
import { BadgeChip } from './StepPanel'

const KEY = 'iaca.whatif.v1'

function Segmented<T extends string | number | boolean>({
  label,
  value,
  options,
  onChange,
  hint,
}: {
  label: string
  value: T
  options: { value: T; label: string; disabled?: boolean }[]
  onChange: (v: T) => void
  hint?: ReactNode
}) {
  return (
    <fieldset className="wi-field">
      <legend>{label}</legend>
      <div className="seg" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            role="radio"
            aria-checked={o.value === value}
            className={o.value === value ? 'on' : ''}
            disabled={o.disabled}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
      {hint && <p className="wi-hint">{hint}</p>}
    </fieldset>
  )
}

const stateLabel: Record<CopyState, string> = {
  readable: 'readable',
  encrypted: 'encrypted',
  placeholder: 'placeholder',
  gone: 'gone',
  none: 'no copy',
}

export function WhatIf() {
  const [s, setS] = useState<Settings>(() => {
    const saved = { ...defaults, ...load<Partial<Settings>>(KEY, {}) }
    // Stored settings may come from an older version of this page.
    if (!(saved.time >= 0 && saved.time < times.length)) saved.time = defaults.time
    return saved
  })
  const [replay, setReplay] = useState(0)
  const [preset, setPreset] = useState<string | null>(null)

  const update = (patch: Partial<Settings>, fromPreset: string | null = null) => {
    setS((prev) => {
      const next = { ...prev, ...patch }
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
      <h1 className="page-title">Change one thing, see where the copies end up</h1>
      <p className="lede">
        Alice sends Bob (or a group) a message. Flip the switches and the map shows every copy that exists afterwards, readable or
        not. <BadgeChip badge="model" />
      </p>

      <div className="wi-layout">
        <aside className="wi-controls" aria-label="Scenario settings">
          <Segmented<Chat>
            label="Chat"
            value={s.chat}
            onChange={(chat) => update({ chat })}
            options={[
              { value: 'direct', label: '1:1 with Bob' },
              { value: 'group', label: 'Group (Bob + Carol)' },
            ]}
          />
          <Segmented<MsgKind>
            label="Alice sends"
            value={s.msg}
            onChange={(msg) => update({ msg })}
            options={[
              { value: 'text', label: 'Text' },
              { value: 'photo', label: 'Photo' },
              { value: 'viewonce', label: 'View once' },
            ]}
          />
          <Segmented<Action>
            label="Then Alice"
            value={s.action}
            onChange={(action) => update({ action })}
            options={[
              { value: 'none', label: 'Does nothing' },
              { value: 'edit', label: 'Edits it', disabled: s.msg !== 'text' },
              { value: 'deleteMe', label: 'Deletes for me' },
              { value: 'deleteAll', label: 'Deletes for everyone' },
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
            <div className="wi-range-label mono">{times[s.time].label}{s.action !== 'none' ? ' · Alice acts now' : ''}</div>
          </fieldset>
          <Segmented<boolean>
            label="Bob’s phone"
            value={s.bobOnline}
            onChange={(bobOnline) => update({ bobOnline })}
            options={[
              { value: true, label: 'Online' },
              { value: false, label: 'Offline the whole time' },
            ]}
          />
          <Segmented<boolean>
            label="Bob opens the chat"
            value={s.bobOpens}
            onChange={(bobOpens) => update({ bobOpens })}
            options={[
              { value: true, label: 'Yes', disabled: !s.bobOnline },
              { value: false, label: 'Not yet', disabled: !s.bobOnline },
            ]}
          />
          <Segmented<boolean>
            label="Bob’s read receipts"
            value={s.receipts}
            onChange={(receipts) => update({ receipts })}
            options={[
              { value: true, label: 'On' },
              { value: false, label: 'Off' },
            ]}
            hint={s.chat === 'group' ? 'Group read receipts can’t be turned off.' : undefined}
          />
          <Segmented<boolean>
            label="Bob’s devices"
            value={s.laptop}
            onChange={(laptop) => update({ laptop })}
            options={[
              { value: false, label: 'Phone' },
              { value: true, label: 'Phone + laptop' },
            ]}
          />
          <Segmented<number>
            label="Disappearing messages"
            value={s.disappearing}
            onChange={(disappearing) => update({ disappearing })}
            options={disappearingOptions.map((d) => ({ value: d.minutes, label: d.label }))}
          />
          <Segmented<boolean>
            label="Bob’s nightly backup"
            value={s.backup}
            onChange={(backup) => update({ backup })}
            options={[
              { value: false, label: 'Off' },
              { value: true, label: 'Ran after it arrived' },
            ]}
          />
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
              window.scrollTo({ top: 0, behavior: 'smooth' })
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
