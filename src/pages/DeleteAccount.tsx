import { Link } from 'react-router-dom'
import PolicyPage, { type PolicySection } from '../components/PolicyPage'
import { TM } from '../components/TM'
import EmailMenu from '../components/EmailMenu'
import { CONTACT_EMAIL } from '../config'

// Linked from the Google Play Data safety form ("Delete account URL" and "Delete data URL"), so it must
// name the app/developer, show the steps first, and say what is deleted or kept.
// Keep the "What gets deleted" list in step with gamevault-lambdas/account/deleteAccount.
const sections: PolicySection[] = [
  {
    heading: 'Delete Your Account in the App',
    body: (
      <>
        <p>The fastest way to delete your GameVault account is from the app:</p>
        <ol>
          <li>Open GameVault and sign in.</li>
          <li>Go to your profile and open <strong>Settings</strong>.</li>
          <li>Tap <strong>Delete Account</strong> and confirm.</li>
        </ol>
        <p>Your account and data are deleted right away. This can't be undone.</p>
      </>
    ),
  },
  {
    heading: 'Request Deletion by Email',
    body: (
      <>
        <p>
          If you no longer have the app or can't sign in, you can ask us to delete your account:
        </p>
        <ol>
          <li>
            Email <EmailMenu>{CONTACT_EMAIL}</EmailMenu> from the email address on your
            GameVault account.
          </li>
          <li>Use the subject line <strong>Delete my account</strong> and include your username.</li>
          <li>
            We'll confirm the request with you and delete your account within 30 days, usually
            much sooner.
          </li>
        </ol>
      </>
    ),
  },
  {
    heading: 'What Gets Deleted',
    body: (
      <>
        <p>When your account is deleted, we permanently remove:</p>
        <ul>
          <li>Your login, email address, username and profile</li>
          <li>Your profile picture</li>
          <li>Your game library, ratings and rankings</li>
          <li>Your reviews, comments, threads, polls and events</li>
          <li>Your likes, follows, followers, blocks and notifications</li>
          <li>Reports you've filed</li>
        </ul>
        <p>
          If you own a community that has other members, ownership passes to another member so
          the community stays up for them. Otherwise it's removed.
        </p>
      </>
    ),
  },
  {
    heading: 'What We Keep',
    body: (
      <>
        <p>We keep a small amount of data for a limited time:</p>
        <ul>
          <li>
            <strong>Feedback you sent us</strong> (your message, email address, app version and
            device platform), kept for up to 90 days so we can finish handling it.
          </li>
          <li>
            <strong>Reports other users filed about your content</strong>, kept for up to 90 days
            for safety and moderation.
          </li>
        </ul>
        <p>
          See our <Link to="/privacy-policy">Privacy Policy</Link> for more on how we handle your
          data.
        </p>
      </>
    ),
  },
  {
    heading: 'Delete Some of Your Data',
    body: (
      <>
        <p>You can delete parts of your data in the app without deleting your account:</p>
        <ul>
          <li>
            <strong>Games, ratings and reviews:</strong> open the game, or find it in your library
            on your profile, and tap Delete. This removes the game from your library along with
            your rating and review.
          </li>
          <li>
            <strong>Likes and follows:</strong> tap the like again to unlike, or unfollow from
            the user's profile.
          </li>
          <li>
            <strong>Blocks:</strong> open Settings, then Blocked Users, to unblock someone.
          </li>
          <li>
            <strong>Bio and username:</strong> open Settings to edit or clear your bio, or change
            your username.
          </li>
          <li>
            <strong>Profile picture:</strong> open Settings, then Change Profile Picture, to
            replace it with a new one.
          </li>
          <li>
            <strong>Notifications:</strong> swipe a notification to delete it.
          </li>
        </ul>
        <p>
          To delete anything else, such as comments, your profile picture or feedback you've sent
          us, email <EmailMenu>{CONTACT_EMAIL}</EmailMenu> from the email address on your account
          and tell us what you'd like removed. We'll delete it within 30 days, usually much
          sooner.
        </p>
      </>
    ),
  },
]

export default function DeleteAccount() {
  return (
    <PolicyPage
      title="Delete Your Account"
      updated="December 2026"
      intro={
        <p>
          This page explains how to delete your GameVault<TM /> account and the data tied to it,
          or just some of your data while keeping your account.
        </p>
      }
      sections={sections}
      contactPrompt="Questions about deleting your account or your data? Reach us at:"
    />
  )
}
