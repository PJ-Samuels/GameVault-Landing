import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import StoreButtons from '../components/StoreButtons'
import { DEMO_PLAYBACK_RATE, DOWNLOAD_ANCHOR, asset } from '../config'
// Imported (not in public/) so the built filename includes a content hash: when the
// recording is replaced, the URL changes and browsers can't keep showing an old copy.
// Pre-rendered forward-then-reverse ("ping-pong"), so when it loops it rewinds instead of jumping.
import demoVideo from '../assets/app-demo-pingpong.mp4'
import demoPoster from '../assets/app-demo-poster.jpg'
import { TM, withTM } from '../components/TM'

const ROADMAP = [
  {
    date: 'JAN 27',
    title: 'Start Rating Now',
    body: 'GameVault officially launches! Start building your collection, rating games, and tracking your gaming journey.',
  },
  {
    date: 'MAY 27',
    title: 'Better Together',
    body: "Gaming gets social. Follow friends, see what they're playing, and discover your next favorite through your community.",
  },
  {
    date: 'AUG 27',
    title: 'Beyond the Screen',
    body: "We're expanding the vault! Board games join the collection, bringing even more ways to track and share what you play.",
  },
  {
    date: null, // rendered as a single long arrow: "and beyond"
    title: 'The Game Never Ends',
    body: "More features, more games, and more ways to connect. We're continuously improving GameVault with our community.",
  },
]

/** The app screen recording, slowed down so each game stays on screen longer. */
function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const apply = () => {
      v.defaultPlaybackRate = DEMO_PLAYBACK_RATE
      v.playbackRate = DEMO_PLAYBACK_RATE
    }
    apply()
    v.addEventListener('loadedmetadata', apply)
    return () => v.removeEventListener('loadedmetadata', apply)
  }, [])
  return (
    <video
      ref={ref}
      src={demoVideo}
      poster={demoPoster}
      autoPlay
      muted
      loop
      playsInline
      aria-label="GameVault app screen recording"
    />
  )
}

// Entrance animations mirror the Wix page: hero and closing CTA float up, the story
// text, roadmap and footer float in from the left, the rating card from the right.
export default function Home() {
  return (
    <>
      <section className="hero">
        <Reveal className="hero-inner" from="up">
          <h1>Unlock Your Game Vault</h1>
          <p>
            Keep track of the games you've played, share your favorites, and see what your friends
            are playing. Your gaming journey, all in one place.
          </p>
          <Link to={DOWNLOAD_ANCHOR} className="btn-community">
            Join the Community
          </Link>
        </Reveal>
      </section>

      <section className="story">
        <div className="story-bg" aria-hidden="true">
          <video
            src={asset('/media/hero-wave.mp4')}
            poster={asset('/media/hero-wave-poster.jpg')}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        <img
          className="shot shot-search"
          src={asset('/media/search-screen.jpg')}
          alt="GameVault search screen with popular games like Grand Theft Auto VI and Silksong"
        />

        {/* Phone rides down the section while scrolling (sticky), like the Wix original */}
        <div className="shot shot-phone-track">
          <div className="shot-phone">
            <DemoVideo />
          </div>
        </div>

        {/* Right side: app screens and friend activity, zigzagging down */}
        <Reveal className="shot shot-discover" from="right">
          <img
            src={asset('/media/discover-header.jpg')}
            alt="GameVault Discover page featuring Grand Theft Auto VI"
          />
        </Reveal>

        <Reveal className="shot shot-status" from="right" delay={100}>
          <img
            src={asset('/media/rating-card.png')}
            alt="Rate a game from half a star to five, and mark it Played, Playing, Want to Play or Dropped"
          />
        </Reveal>

        <Reveal className="shot shot-review-zelda" from="right">
          <img
            src={asset('/media/review-zelda.jpg')}
            alt="A friend is playing The Legend of Zelda: Tears of the Kingdom, rated five stars"
          />
        </Reveal>

        <Reveal className="shot shot-review-bloons" from="right" delay={100}>
          <img src={asset('/media/social-post.png')} alt="A friend's rating of Bloons TD 6" />
        </Reveal>

        <Reveal className="shot shot-social" from="right">
          <img
            src={asset('/media/review-gta6.jpg')}
            alt="A friend's five-star review of Grand Theft Auto VI"
          />
        </Reveal>

        {/* Left side, in normal flow so the section grows if the text wraps more:
            the description, then games marked Playing, Played and Want to Play under it */}
        <div className="story-left">
          <Reveal className="story-text" from="left">
            <h2>
              Every game has a story.
              <br />
              Track yours.
            </h2>
            <p>
              From the games you couldn't put down to the ones you'd rather forget, every game is
              part of your story.
            </p>
            <p>
              GameVault<TM /> is your personal space to collect, rate, and remember the games you've
              played, while connecting with friends who love gaming just as much as you do.
            </p>
          </Reveal>

          <div className="story-values">
            <Reveal className="story-value" from="left">
              <img
                src={asset('/media/card-zelda-ocarina.jpg')}
                alt="The Legend of Zelda: Ocarina of Time rated five stars and marked Playing"
              />
            </Reveal>
            <Reveal className="story-value" from="left" delay={100}>
              <img
                src={asset('/media/card-mariokart.jpg')}
                alt="Mario Kart 8 Deluxe rated five stars and marked played"
              />
            </Reveal>
            <Reveal className="story-value" from="left" delay={200}>
              <img
                src={asset('/media/card-pokemon-emerald.jpg')}
                alt="Pokémon Emerald Version marked Want to Play"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="roadmap">
        <Reveal className="roadmap-intro" from="left">
          <h2>What's Next for GameVault<TM />?</h2>
          <p>
            We're just getting started. From building your personal game collection to connecting
            with a community of players, here's a sneak peek at what's coming to GameVault<TM />.
          </p>
          <Link to="/patch-notes" className="roadmap-patch-link">
            See what's already shipped in the patch notes →
          </Link>
        </Reveal>
        <Reveal className="roadmap-grid" from="left">
          {ROADMAP.map((item) => (
            <div key={item.title} className="roadmap-item">
              {item.date ? (
                <h3>{item.date}</h3>
              ) : (
                <h3 className="roadmap-arrow" aria-label="And beyond">
                  {/* One long arrow, drawn to the same height as the date text */}
                  <svg viewBox="0 0 120 40" aria-hidden="true">
                    <path
                      d="M4 20 H108 M90 4 L112 20 L90 36"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </h3>
              )}
              <p className="roadmap-title">{item.title}</p>
              <p className="roadmap-body">{withTM(item.body)}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="learn-more">
        <Reveal className="learn-more-card" from="up">
          <div>
            <h2>Learn more about the app</h2>
            <p>Why we built GameVault<TM />, and how it brings your friends and your games together.</p>
          </div>
          <Link to="/about" className="btn-learn">
            <span>About GameVault<TM /></span> <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>

      <section className="cta" id="download">
        <Reveal className="cta-inner" from="up">
          <h2>Your next favorite game is out there.</h2>
          <p>
            Start building your vault, share your gaming journey, and discover what's worth playing
            next.
          </p>
          <StoreButtons />
        </Reveal>
      </section>

      <Reveal as="section" className="home-legal" from="fade" aria-label="Privacy and terms">
        <p>How we handle your data and the rules for using GameVault<TM />:</p>
        <nav>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span aria-hidden="true">·</span>
          <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
        </nav>
      </Reveal>
    </>
  )
}
