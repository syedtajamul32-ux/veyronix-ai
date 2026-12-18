import { Link } from 'react-router'

export default function Button({ to, href, variant = 'primary', className = '', children, ...props }) {
  const cls = `btn btn-${variant} ${className}`
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
  return <button type="button" className={cls} {...props}>{children}</button>
}
