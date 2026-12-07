import type { ReactNode } from 'react'
import { TM } from '../components/TM'

type Release = {
  version: string
  date: string
  title: string
  intro?: ReactNode
  groups: { heading: string; items: ReactNode[] }[]
}

// Newest release first. To publish an update, add a new entry at the top.
const RELEASES: Release[] = [
  {
    version: '1.0.0',
    date: 'January 2027',
    title: 'Launch',
    intro: (
      <p>
        The first release of GameVault<TM />. Start building your vault, rate what you play, and
        see what your friends are into.
      </p>
    ),
    groups: [
      {
        heading: 'Accounts',
        items: [
          'Sign up with email, or continue with Apple, Google or Discord.',
          'Set your username, bio and profile picture.',
        ],
      },
      {
        heading: 'Rating and Tracking',
        items: [
          'Rate any game from half a star to five stars.',
          'Mark games as Played, Playing, Want to Play or Dropped.',
          'Write reviews and pick your favorite games.',
        ],
      },
      {
        heading: 'Search and Discover',
        items: [
          'Search for games and narrow results with filters.',
          'Browse the Discover page for popular and upcoming games, with filters and sorting.',
          'Game pages with details and community reviews.',
        ],
      },
      {
        heading: 'Friends and Feed',
        items: [
          'Follow friends and see who follows you.',
          "A home feed of your friends' ratings and reviews, with comments.",
        ],
      },
      {
        heading: 'Your Profile',
        items: [
          'Your game list with filters and sorting (recently added, highest rated, A–Z and more).',
          'Stats at a glance: total games, average rating, reviews written, followers and following.',
        ],
      },
      {
        heading: 'Safety and Settings',
        items: [
          'Report reviews and comments, and block users.',
          'Send feedback straight from Settings.',
          'Delete your account and its data at any time.',
        ],
      },
    ],
  },
]

export default function PatchNotes() {
  return (
    <section className="policy patch-notes">
      <h1 className="policy-title">Patch Notes</h1>
      <div className="policy-card">
        <article className="policy-body">
          <div className="policy-intro">
            <p>What's new in GameVault<TM />, release by release.</p>
          </div>

          {RELEASES.map((r) => (
            <section key={r.version} id={`v${r.version}`} className="policy-section">
              <p className="policy-updated">{r.date}</p>
              <h2>
                <span className="policy-num">v{r.version}</span>
                {r.title}
              </h2>
              {r.intro}
              {r.groups.map((g) => (
                <div key={g.heading} className="patch-group">
                  <h3>{g.heading}</h3>
                  <ul>
                    {g.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </article>

        <nav className="policy-toc" aria-label="Versions">
          <p>Versions</p>
          <ol>
            {RELEASES.map((r) => (
              <li key={r.version}>
                <a href={`#v${r.version}`}>
                  v{r.version} · {r.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
