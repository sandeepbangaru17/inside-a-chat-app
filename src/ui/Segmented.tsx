import type { ReactNode } from 'react'

/** A labelled row of radio buttons, used by the What if? playgrounds. */
export function Segmented<T extends string | number | boolean>({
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
