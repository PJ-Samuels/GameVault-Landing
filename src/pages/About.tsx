import Reveal from '../components/Reveal'
import StoreButtons from '../components/StoreButtons'
import { PROFILE_SCREENSHOT, asset } from '../config'
import { TM } from '../components/TM'

export default function About() {
  return (
    <>
      <section className="mission">
        <Reveal className="mission-text" from="left">
          <p className="mission-eyebrow">Our Mission</p>
          <h1>One place for everything you play.</h1>
          <p>
            Games bring people together, but the way we play is scattered. Your friends might be on
            PlayStation, Xbox, Switch or PC. Some are hooked on a mobile game, some are deep in
            a daily puzzle, and some would rather break out a board game on game night. Every
            platform keeps its own library, its own friends list and its own achievements, and none
            of them talk to each other.
          </p>
          <p>
            GameVault<TM /> was built to connect people across all of it. It's one place to keep track of
            every game you play, whether that's a console blockbuster like GTA VI, a PC favorite
            like Overwatch, a mobile habit like Clash Royale, a daily Wordle, an indie gem like
            Silksong, or the board game you can't stop bringing to the table. And more importantly,
            it's a place to enjoy them with your friends.
          </p>
          <p>
            Rate what you've played, share your favorites, and see what everyone else is playing,
            no matter where they play it. Most of all, GameVault<TM /> is about your friends: see what
            they're into and which platform they're on, so it's easy to find something to play
            together.
          </p>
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
