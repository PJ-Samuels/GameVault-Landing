import { Link } from 'react-router-dom'
import PolicyPage from '../components/PolicyPage'

// The Wix prototype's Cookie Policy page still holds Wix's template instructions
// ("how to write your own Cookie Policy"), not a real policy. This keeps the page
// and route in place with a placeholder until the real policy is written.
export default function CookiePolicy() {
  return (
    <PolicyPage
      title="Cookie Policy"
      updated="November 2026"
      intro={
        <p>
          [Placeholder] GameVault's Cookie Policy is being finalized. It will explain which cookies
          and similar technologies (such as web beacons and local storage) our website uses, what
          information they collect, and how you can manage your preferences.
        </p>
      }
      sections={[
        {
          heading: 'In the Meantime',
          body: (
            <p>
              See the "Cookies and Similar Technologies" section of our{' '}
              <Link to="/privacy-policy#cookies-and-similar-technologies">Privacy Policy</Link> for
              how we use cookies and similar technologies.
            </p>
          ),
        },
      ]}
      contactPrompt="If you have questions about how we use cookies, please contact us at:"
    />
  )
}
