import PageHeader from '../components/PageHeader'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <>
      <PageHeader title="404: page not found">The address may be mistyped, or the page has moved.</PageHeader>
      <div className="wrap section flex flex-wrap gap-3"><Button to="/">Go to the homepage</Button><Button to="/services" variant="ghost">Browse services</Button></div>
    </>
  )
}
