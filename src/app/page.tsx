import Spotlight from '@/components/Spotlight'

// 48pt (64px) stays the ceiling, so the title is unchanged on desktop; below
// that it scales with the viewport so the name holds one line instead of
// breaking. The middle term is derived, not guessed: "John Walbolt" in this
// face at this tracking measures 5.52x its font size, and the narrowest
// common viewport (390px) leaves 342px between the 24px gutters. 14.4vw puts
// the name at 310px there — inside that box, with margin for a narrower
// phone. It reaches the 64px ceiling at 445px and holds there upward.
const TITLE_SIZE = 'clamp(40px, 14.4vw, 64px)'
const BODY_SIZE = '14pt' // 18.67px

// No flat text colours are left here. Every piece of copy is painted with a
// pointer-following gradient, defined by the [data-spotlight] rules in
// globals.css: an #E9C46A core (10.83:1 on this ground) falling off to the
// element's own resting colour — #F5F5F5 (16.60:1) for the name, #A8A8A8
// (7.61:1) for the body and email.
//
// Every colour along every sweep clears AAA even at body size, so no point in
// any gradient is the weak link. That margin is deliberate: light-on-dark text
// is harder to read at a given ratio than dark-on-light, because thin strokes
// bloom against the dark ground, so this theme is set with more contrast than
// its light predecessor rather than the same amount. The gold is the floor of
// every sweep and it sits far above the 4.5:1 bar.
//
// The spotlight-* classes below pick which resting colour applies. Setting
// `color` inline here instead would outrank the transparent fill the clipped
// gradient needs, and silently flatten it back to solid.

// SF Pro is not redistributable, so it is not bundled — it is reached through
// locally installed copies. The named families lead: measuring rendered text
// showed `-apple-system` resolving identically to a bogus family here, while
// "SF Pro Display" and "SF Pro Text" both resolve to real, distinct faces, so
// relying on the keyword alone would have silently fallen back. Display is the
// optical size Apple intends above 20pt, which is where this title sits.
// `system-ui` and `-apple-system` stay as backstops for Apple devices that
// expose SF only through those; non-Apple visitors land on sans-serif.
const SF_PRO =
  '"SF Pro Display", "SF Pro Text", "SF Pro", system-ui, -apple-system, BlinkMacSystemFont, sans-serif'

export default function Home() {
  return (
    // Single column, centred on the page both ways. The content sits in a
    // 500px block that is itself centred, rather than each line being
    // centre-aligned: the text keeps its flush left edge, which holds the
    // title, body and email on one axis instead of three ragged ones.
    // The horizontal padding scales with the viewport so the block still has
    // room to breathe on a small screen.
    // On a phone the block is anchored near the top rather than centred: on a
    // 390x844 screen, centring put 214px of empty space above the name, which
    // pushed the copy toward the fold for no gain. From sm up there is enough
    // height that centring reads as deliberate, so it comes back.
    <main className="flex min-h-screen w-full flex-col items-center justify-start px-6 pb-16 pt-20 sm:justify-center sm:px-12 sm:py-24 md:px-20 lg:px-32 xl:px-40">
      <Spotlight className="spotlight-root w-full max-w-[500px]">
        {/* No `color` in this style object on purpose: an inline colour would
          outrank the `color: transparent` that lets the clipped gradient
          show through, and the name would render flat. */}
        <h1
          data-spotlight
          style={{
            fontFamily: SF_PRO,
            fontSize: TITLE_SIZE,
            fontWeight: 600,
          }}
          className="spotlight-bright leading-[1.1] tracking-[-0.02em]"
        >
          John Walbolt
        </h1>

        {/* Same family as the title, at regular weight — the heading is the
          only thing asked to be semibold. The measure is held by the 500px
          wrapper above, which keeps the line at ~65 characters instead of
          running the full width of the screen. */}
        <p
          data-spotlight
          style={{
            fontFamily: SF_PRO,
            fontSize: BODY_SIZE,
            fontWeight: 400,
          }}
          className="spotlight-muted mt-6 leading-[1.55]"
        >
          My mobile apps have passed 1 million downloads on the App Store, and I continue
          to work on my own digital project while helping clients with theirs. I
          specialize in using user research and analytics to make data-informed design and
          product decisions. Some key metrics I focus on are activation, retention, and
          download-to-paid conversion.
        </p>

        {/* The address is a mailto link, not plain text — a visitor who wants
          to reach you should not have to select and copy it. The label stays
          outside the anchor so only the address itself is the target. */}
        <p
          data-spotlight
          style={{
            fontFamily: SF_PRO,
            fontSize: BODY_SIZE,
            fontWeight: 400,
          }}
          className="spotlight-muted mt-6 leading-[1.55]"
        >
          Email:{' '}
          <a
            data-spotlight
            href="mailto:JohnWalbolt@gmail.com"
            className="spotlight-muted underline underline-offset-4 transition-colors"
          >
            JohnWalbolt@gmail.com
          </a>
        </p>
      </Spotlight>
    </main>
  )
}
