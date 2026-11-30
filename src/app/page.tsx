// 48pt (64px) stays the ceiling, so the title is unchanged on desktop; below
// that it scales with the viewport so the name holds one line instead of
// breaking. The middle term is derived, not guessed: "John Walbolt" in this
// face at this tracking measures 5.52x its font size, and the narrowest
// common viewport (390px) leaves 342px between the 24px gutters. 14.4vw puts
// the name at 310px there — inside that box, with margin for a narrower
// phone. It reaches the 64px ceiling at 445px and holds there upward.
const TITLE_SIZE = 'clamp(40px, 14.4vw, 64px)'
const BODY_SIZE = '14pt' // 18.67px

// Contrast against the white page, by the WCAG formula:
//   #222222  15.9:1 — passes AA and AAA
//   #757575   4.61:1 — passes AA for normal-size text (4.5:1 floor)
// The body is normal-size text at any of these sizes: the 18pt threshold that
// would relax the requirement to 3:1 is above where it sits, so 4.5:1 is the
// bar that applies. Dropping the colour any lighter than #757575 breaks it.
const NAME_COLOR = '#222222'
const BODY_COLOR = '#757575'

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
      <div className="w-full max-w-[500px]">
        <h1
          style={{
            fontFamily: SF_PRO,
            fontSize: TITLE_SIZE,
            fontWeight: 600,
            color: NAME_COLOR,
          }}
          className="leading-[1.1] tracking-[-0.02em]"
        >
          John Walbolt
        </h1>

        {/* Same family as the title, at regular weight — the heading is the
          only thing asked to be semibold. The measure is held by the 500px
          wrapper above, which keeps the line at ~65 characters instead of
          running the full width of the screen. */}
        <p
          style={{
            fontFamily: SF_PRO,
            fontSize: BODY_SIZE,
            fontWeight: 400,
            color: BODY_COLOR,
          }}
          className="mt-10 leading-[1.55]"
        >
          My founder-led mobile apps have passed 1 million downloads on the App Store, and
          I continue to work on my own digital project while helping clients with theirs.
          I specialize in using user research and analytics to make data-informed design
          and product decisions. Some key metrics I focus on are activation, retention,
          and download-to-paid conversion.
        </p>

        {/* The address is a mailto link, not plain text — a visitor who wants
          to reach you should not have to select and copy it. The label stays
          outside the anchor so only the address itself is the target. */}
        <p
          style={{
            fontFamily: SF_PRO,
            fontSize: BODY_SIZE,
            fontWeight: 400,
            color: BODY_COLOR,
          }}
          className="mt-6 leading-[1.55]"
        >
          Email:{' '}
          <a
            href="mailto:JohnWalbolt@gmail.com"
            className="underline underline-offset-4 transition-colors hover:text-[#222222]"
          >
            JohnWalbolt@gmail.com
          </a>
        </p>
      </div>
    </main>
  )
}
