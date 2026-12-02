import Reveal from '../components/Reveal'
import StoreButtons from '../components/StoreButtons'
import { PROFILE_SCREENSHOT, asset } from '../config'

const GAME_TYPES = [
  { label: 'Daily games', games: 'Wordle, Clash Royale' },
  { label: 'Blockbusters', games: 'GTA VI, Fortnite, Overwatch' },
  { label: 'Indie gems', games: 'Silksong' },
]

export default function About() {
  return (
    <>
      <section className="mission">
        <Reveal className="mission-text" from="left">
          <p className="mission-eyebrow">Our Mission</p>
          <h1>One place for everything you play.</h1>
          <p>
            We built GameVault so you can see what everyone is playing, across every platform. Quick
            daily games like Wordle and Clash Royale, the biggest releases like GTA VI, Fortnite and
            Overwatch, and indie gems like Silksong all belong in your vault.
          </p>
          <p>
            Most of all, it's about your friends. See what they're playing and which console
            they're on, so you can jump in and play together.
          </p>
          <ul className="mission-types">
            {GAME_TYPES.map((t) => (
              <li key={t.label}>
                <span>{t.label}</span>
                {t.games}
              </li>
            ))}
          </ul>
        </Reveal>
        {PROFILE_SCREENSHOT && (
          <Reveal className="mission-shot" from="right">
            <img src={asset(PROFILE_SCREENSHOT)} alt="A GameVault profile page with game ratings" />
          </Reveal>
        )}
      </section>

      <section className="cta about-cta">
        <Reveal className="cta-inner" from="up">
          <h2>Start building your vault.</h2>
          <p>Rate what you play, follow your friends, and find your next favorite game.</p>
          <StoreButtons />
        </Reveal>
      </section>
    </>
  )
}
