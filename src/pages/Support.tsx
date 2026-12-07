import { Link } from 'react-router-dom'
import PolicyPage, { type PolicySection } from '../components/PolicyPage'
import { TM } from '../components/TM'

const sections: PolicySection[] = [
  {
    heading: 'Getting Help',
    body: (
      <p>
        Having trouble with GameVault<TM />? Email us using the address below and we'll get back
        to you, usually within 2 business days. Let us know what device you're using and what
        happened, and include a screenshot if you can.
      </p>
    ),
  },
  {
    heading: 'Account and Data',
    body: (
      <>
        <p>
          You can change your username, bio and profile picture from Settings in the app.
        </p>
        <p>
          To delete your account and all of its data, open Settings in the app and tap Delete
          Account. If you can't sign in, email us from the address on your account and we'll
          delete it for you. See our <Link to="/privacy-policy">Privacy Policy</Link> for how we
          handle your data.
        </p>
      </>
    ),
  },
  {
    heading: 'Reporting and Blocking',
    body: (
      <p>
        If someone's review or comment breaks our{' '}
        <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>, report it from the app,
        where you can also block that user. You can manage blocked users from Settings.
      </p>
    ),
  },
  {
    heading: 'Feedback',
    body: (
      <p>
        Found a bug or have an idea? Open Settings in the app and tap Send Feedback, or email us.
      </p>
    ),
  },
]

export default function Support() {
  return (
    <PolicyPage
      title="Support"
      updated="December 2026"
      intro={<p>Need a hand? Here's how to get help with GameVault<TM />.</p>}
      sections={sections}
      contactPrompt="Questions, problems or account requests? Reach us at:"
    />
  )
}
