import PageHeader from '../../components/PageHeader'
import { legal, updated } from '../../data/legal'
import { formatDate } from '../../data/blog'

export default function LegalPage({ doc, children }) {
  const { title, sections } = legal[doc]
  return (
    <>
      <PageHeader title={title}>Last updated {formatDate(updated)}</PageHeader>
      <div className="wrap section !max-w-3xl">
        {sections.map(([h, text]) => (
          <section key={h} className="mb-10 border-t border-line pt-6">
            <h2 className="!text-3xl">{h}</h2>
            <p className="mt-3 text-mute">{text}</p>
          </section>
        ))}
        {children}
      </div>
    </>
  )
}
