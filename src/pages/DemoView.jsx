import { Link, useParams } from 'react-router'
import { demos } from '../data/demos'
import Salon from './demos/Salon'
import Chat from './demos/Chat'
import Pipeline from './demos/Pipeline'
import NotFound from './NotFound'

const views = { 'salon-booking': Salon, 'support-assistant': Chat, 'sales-pipeline': Pipeline }

export default function DemoView() {
  const { slug } = useParams()
  const demo = demos.find((d) => d.slug === slug)
  const View = views[slug]
  if (!demo || !View) return <NotFound />
  return (
    <div className="wrap pt-28 pb-20">
      <Link to="/demos" className="link">Back to all demos</Link>
      <h1 className="mt-4 !text-4xl">{demo.name}</h1>
      <p className="mt-2 mb-6 text-mute">Demonstration project with made-up data. Not client work.</p>
      <div id="demo-frame" className="border border-line"><View /></div>
    </div>
  )
}
