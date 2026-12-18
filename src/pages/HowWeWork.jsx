import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import { Scene } from '../components/Scroll3D'
import { stages } from '../data/process'

export default function HowWeWork() {
  return (
    <>
      <PageHeader title="How we work">A clear path from first conversation to delivered project.</PageHeader>
      <div className="wrap section">
        <ol className="mx-auto max-w-3xl">
          {stages.map(([t, d], i) => (
            <li key={t} className="mb-6">
              <Scene>
                <div className="panel cut flex flex-col gap-4 p-7 sm:flex-row sm:gap-8" style={{ '--cut': '30px' }}>
                  <span className="font-display text-7xl text-violet">{String(i + 1).padStart(2, '0')}</span>
                  <div><h2 className="!text-4xl">{t}</h2><p className="mt-2 text-mute">{d}</p></div>
                </div>
              </Scene>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center"><Button to="/contact">Send a project enquiry</Button></div>
      </div>
    </>
  )
}
