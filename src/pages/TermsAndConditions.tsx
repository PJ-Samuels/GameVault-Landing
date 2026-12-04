import { Link } from 'react-router-dom'
import PolicyPage, { type PolicySection } from '../components/PolicyPage'
import { TM } from '../components/TM'

const sections: PolicySection[] = [
  {
    heading: 'Use of Our Services',
    body: (
      <>
        <p>
          GameVault<TM /> provides a platform for users to discover, organize, rate, and share games and
          related content.
        </p>
        <p>
          You agree to use our Services responsibly and in accordance with applicable laws and
          regulations.
        </p>
        <p>
          We reserve the right to modify, suspend, or discontinue any part of our Services at any
          time, subject to applicable law.
        </p>
      </>
    ),
  },
  {
    heading: 'User Accounts',
    body: (
      <>
        <p>Certain features may require you to create an account.</p>
        <p>
          You are responsible for maintaining the confidentiality of your account credentials and
          for activity conducted through your account.
        </p>
        <p>
          You agree to provide accurate information when creating an account and to notify us if
          you suspect unauthorized access.
        </p>
        <p>
          We reserve the right to suspend or terminate accounts that violate these Terms or
          compromise the security of our Services.
        </p>
      </>
    ),
  },
  {
    heading: 'User Content',
    body: (
      <>
        <p>
          GameVault<TM /> may allow users to submit ratings, reviews, comments, and other content ("User
          Content").
        </p>
        <p>You retain ownership of the original content you create and submit.</p>
        <p>
          By posting User Content, you grant GameVault<TM /> a non-exclusive, worldwide, royalty-free
          license to host, store, reproduce, display, and distribute that content as reasonably
          necessary to operate, maintain, and improve our Services. This license ends when your
          content is deleted, except where continued use is reasonably necessary for technical,
          legal, or operational purposes.
        </p>
        <p>You are responsible for the content you share and agree not to post material that:</p>
        <ul>
          <li>Violates applicable laws or regulations</li>
          <li>Infringes on the rights of others</li>
          <li>Contains harassment, threats, or hateful content</li>
          <li>Is fraudulent, misleading, or intentionally deceptive</li>
          <li>Contains spam, malicious software, or harmful material</li>
          <li>Otherwise interferes with the operation or safety of our Services</li>
        </ul>
        <p>
          We reserve the right to review, remove, or restrict content that violates these Terms or
          applicable law.
        </p>
      </>
    ),
  },
  {
    heading: 'Intellectual Property',
    body: (
      <>
        <p>
          GameVault<TM /> and its associated branding, design, software, and original content are owned
          by GameVault<TM /> or its respective licensors and are protected by applicable intellectual
          property laws.
        </p>
        <p>
          Game titles, images, trademarks, and other third-party materials displayed through our
          Services remain the property of their respective owners.
        </p>
        <p>
          You may not reproduce, distribute, modify, or commercially exploit materials from our
          Services without appropriate authorization.
        </p>
      </>
    ),
  },
  {
    heading: 'Acceptable Use',
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Use our Services for unlawful or unauthorized purposes</li>
          <li>Attempt to gain unauthorized access to accounts or systems</li>
          <li>Disrupt or interfere with the functionality of our Services</li>
          <li>Impersonate another person or misrepresent your identity</li>
          <li>Use automated tools to access or collect information without authorization</li>
          <li>Engage in activities that harm GameVault<TM /> or its users</li>
        </ul>
        <p>
          We may take appropriate action against accounts or activities that violate these
          guidelines.
        </p>
      </>
    ),
  },
  {
    heading: 'Third-Party Content and Services',
    body: (
      <>
        <p>
          Our Services may contain information, links, or integrations provided by third parties.
        </p>
        <p>
          GameVault<TM /> does not control or guarantee the accuracy, availability, or reliability of
          third-party content or services.
        </p>
        <p>
          Your interactions with third-party platforms may be subject to their respective terms and
          policies.
        </p>
      </>
    ),
  },
  {
    heading: 'Availability and Changes',
    body: (
      <>
        <p>
          We strive to provide a reliable and enjoyable experience. However, we do not guarantee
          that our Services will always be available, uninterrupted, or error-free.
        </p>
        <p>We may update, modify, or remove features as GameVault<TM /> evolves.</p>
      </>
    ),
  },
  {
    heading: 'Disclaimer of Warranties',
    body: (
      <>
        <p>Our Services are provided on an "as is" and "as available" basis.</p>
        <p>
          To the extent permitted by applicable law, GameVault<TM /> disclaims warranties of any kind,
          whether express or implied, including warranties of merchantability, fitness for a
          particular purpose, and non-infringement.
        </p>
        <p>
          We do not guarantee the accuracy, completeness, or reliability of information or content
          available through our Services.
        </p>
        <p>Nothing in these Terms excludes warranties or rights that cannot legally be excluded.</p>
      </>
    ),
  },
  {
    heading: 'Limitation of Liability',
    body: (
      <>
        <p>
          To the extent permitted by applicable law, GameVault<TM /> and its operators, affiliates, and
          service providers will not be liable for indirect, incidental, special, consequential,
          or punitive damages arising from your use of our Services.
        </p>
        <p>
          Nothing in these Terms limits or excludes liability that cannot legally be limited or
          excluded.
        </p>
      </>
    ),
  },
  {
    heading: 'Account Termination',
    body: (
      <>
        <p>You may stop using our Services at any time.</p>
        <p>
          We reserve the right to suspend or terminate your access if you violate these Terms,
          engage in harmful activity, or misuse our Services.
        </p>
        <p>
          Account termination may result in the loss of access to certain information or features.
        </p>
      </>
    ),
  },
  {
    heading: 'Privacy',
    body: (
      <>
        <p>Your privacy is important to us.</p>
        <p>
          Our collection and use of personal information are described in our separate{' '}
          <Link to="/privacy-policy">Privacy Policy</Link>, which we encourage you to review.
        </p>
      </>
    ),
  },
  {
    heading: 'Changes to These Terms',
    body: (
      <>
        <p>
          We may update these Terms periodically to reflect changes to our Services, business
          practices, or legal requirements.
        </p>
        <p>
          Updated Terms will be posted on this page with a revised "Last updated" date. We will
          provide additional notice or obtain consent when required by applicable law.
        </p>
        <p>
          Your continued use of our Services after updated Terms take effect constitutes
          acceptance where permitted by law.
        </p>
      </>
    ),
  },
  {
    heading: 'Governing Law',
    body: (
      <p>
        These Terms are governed by the laws of [State/Country], without regard to conflict-of-law
        principles, except where applicable law requires otherwise.
      </p>
    ),
  },
]

export default function TermsAndConditions() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      updated="November 2026"
      intro={
        <>
          <p>
            Welcome to GameVault<TM />! These Terms &amp; Conditions ("Terms") govern your access to and
            use of the GameVault<TM /> website, application, and related services (collectively, the
            "Services").
          </p>
          <p>
            By accessing or using our Services, you agree to these Terms. If you do not agree,
            please discontinue use of our Services.
          </p>
        </>
      }
      sections={sections}
      contactPrompt="If you have questions or concerns about these Terms & Conditions, please contact us at:"
    />
  )
}
