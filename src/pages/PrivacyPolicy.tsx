import PolicyPage, { type PolicySection } from '../components/PolicyPage'
import { TM } from '../components/TM'

const sections: PolicySection[] = [
  {
    heading: 'Information We Collect',
    body: (
      <>
        <p>
          We may collect information that you provide directly to us, such as your name, email
          address, account details, and other information you choose to share while using our
          Services.
        </p>
        <p>
          We may also automatically collect certain information about your device, browsing
          activity, and interactions with our Services to help us improve functionality and user
          experience.
        </p>
      </>
    ),
  },
  {
    heading: 'How We Use Your Information',
    body: (
      <>
        <p>We may use the information we collect to:</p>
        <ul>
          <li>Provide, operate, and maintain our Services</li>
          <li>Create and manage user accounts</li>
          <li>Personalize and improve your experience</li>
          <li>Enable features and interactions between users</li>
          <li>Communicate updates and important information</li>
          <li>Monitor performance and improve our Services</li>
          <li>Maintain the security and integrity of our platform</li>
          <li>Comply with applicable laws and regulations</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Information Sharing',
    body: (
      <>
        <p>
          We may share information with trusted third-party service providers that assist in
          operating and improving our Services.
        </p>
        <p>
          Certain information you choose to share through public or social features may be visible
          to other users.
        </p>
        <p>
          We may also disclose information when required by law or when necessary to protect our
          rights, users, or Services.
        </p>
      </>
    ),
  },
  {
    heading: 'Data Security',
    body: (
      <>
        <p>
          We take reasonable measures to help protect your information from unauthorized access,
          misuse, or disclosure.
        </p>
        <p>
          However, no method of electronic transmission or storage is completely secure, and we
          cannot guarantee absolute security.
        </p>
      </>
    ),
  },
  {
    heading: 'Data Retention',
    body: (
      <p>
        We retain personal information for as long as reasonably necessary to provide our Services,
        fulfill legitimate business purposes, and comply with applicable legal obligations.
      </p>
    ),
  },
  {
    heading: 'Your Choices and Rights',
    body: (
      <>
        <p>
          You may have the right to access, update, or request the deletion of your personal
          information, depending on applicable laws.
        </p>
        <p>
          You may also be able to manage certain account settings and privacy preferences through
          our Services.
        </p>
        <p>
          To submit a privacy-related request, please contact us using the information provided
          below.
        </p>
      </>
    ),
  },
  {
    heading: 'Cookies and Similar Technologies',
    body: (
      <>
        <p>
          Our website does not currently use cookies, analytics, or similar tracking technologies.
        </p>
        <p>
          The GameVault<TM /> app may store information on your device, such as keeping you signed in,
          so that it works properly.
        </p>
        <p>
          If we begin using cookies or similar technologies on our website, we will update this
          Privacy Policy and ask for your consent where required by law.
        </p>
      </>
    ),
  },
  {
    heading: "Children's Privacy",
    body: (
      <>
        <p>
          Our Services are not intended for children under the age of 13. We do not knowingly
          collect personal information from children under 13.
        </p>
        <p>
          If we become aware that such information has been collected without any legally required
          consent, we will take appropriate steps to remove it.
        </p>
      </>
    ),
  },
  {
    heading: 'Third-Party Services',
    body: (
      <>
        <p>
          Our Services may contain links to or integrate with third-party websites, applications,
          or services.
        </p>
        <p>
          We are not responsible for the privacy practices of third parties. We encourage you to
          review their respective privacy policies.
        </p>
      </>
    ),
  },
  {
    heading: 'Changes to This Privacy Policy',
    body: (
      <>
        <p>
          We may update this Privacy Policy periodically to reflect changes to our Services,
          practices, or legal requirements.
        </p>
        <p>
          Any updates will be posted on this page with a revised "Last updated" date. We will
          provide additional notice when required by law.
        </p>
      </>
    ),
  },
]

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      title="Privacy Policy"
      updated="November 2026"
      intro={
        <p>
          At GameVault<TM />, we value your privacy and are committed to protecting your personal
          information. This Privacy Policy explains how we collect, use, and protect information
          when you access our website, application, and related services (collectively, the
          "Services").
        </p>
      }
      sections={sections}
      contactPrompt="If you have questions or concerns regarding this Privacy Policy, please contact us at:"
    />
  )
}
