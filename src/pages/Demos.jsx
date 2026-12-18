import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import { Reveal } from '../components/Scroll3D'
import { demos } from '../data/demos'
import { tiltHandlers } from '../lib/motion'

export default function Demos() {
  return (
    <>
      <PageHeader title="Demo projects">Working samples you can try. They are demonstrations with made-up businesses and sample data, not client work.</PageHeader>
      <div className="wrap section grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {demos.map((d) => (
          <Reveal key={d.slug}>
            <article className="tilt panel relative flex h-full flex-col" {...tiltHandlers}>
              <img src={d.image} alt={`Screenshot of the ${d.name} demo`} width="960" height="600" loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="flex grow flex-col p-6">
                <p className="text-sm text-mute">Demo project. {d.category}</p>
                <h2 className="mt-1 !text-3xl">{d.name}</h2>
                <p className="mt-2 mb-6 text-mute">{d.description}</p>
                <Button to={`/demos/${d.slug}`} className="mt-auto">View Demo</Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  )
}
