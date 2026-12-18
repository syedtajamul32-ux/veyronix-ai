import LegalPage from './LegalPage'
import { openCookieSettings } from '../../components/CookieConsent'
export default function Cookies() {
  return <LegalPage doc="cookies"><button type="button" className="btn btn-primary" onClick={openCookieSettings}>Open cookie settings</button></LegalPage>
}
