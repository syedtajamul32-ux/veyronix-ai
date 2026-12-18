export default function Field({ id, label, error, as: Tag = 'input', children, ...props }) {
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <Tag id={id} name={id} className="field" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props}>{children}</Tag>
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

// Hidden field that people never see; bots tend to fill it in.
export const Honeypot = ({ value, onChange }) => (
  <div className="absolute -left-[9999px]" aria-hidden="true">
    <label>Leave this empty<input tabIndex={-1} autoComplete="off" name="website" value={value} onChange={onChange} /></label>
  </div>
)
