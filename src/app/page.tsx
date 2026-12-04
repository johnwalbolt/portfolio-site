import GradientName from '@/components/GradientName'

// 48pt (64px) stays the ceiling, so the title is unchanged on desktop; below
// that it scales with the viewport so the name holds one line instead of
// breaking. The middle term is derived, not guessed: "John Walbolt" in this
// face at this tracking measures 5.52x its font size, and the narrowest
// common viewport (390px) leaves 342px between the 24px gutters. 14.4vw puts
// the name at 310px there — inside that box, with margin for a narrower
// phone. It reaches the 64px ceiling at 445px and holds there upward.
const TITLE_SIZE = 'clamp(40px, 14.4vw, 64px)'
const BODY_SIZE = '14pt' // 18.67px

// Contrast against the #161616 page (set on body in globals.css), by the
// WCAG formula:
//   #A8A8A8   7.61:1 — body and email; passes AA and AAA
// The name is not a flat colour any more: it is painted with a pointer-
// following gradient running #E9C46A (10.83:1) to #F5F5F5 (16.60:1), both
// defined in the .name-gradient rule in globals.css. Both ends clear AAA
// even at body size, so no point along it is the weak link.
// The body is normal-size text at any of these sizes: the 18pt threshold that
// would relax the requirement to 3:1 is above where it sits, so 4.5:1 is the
// bar that applies. #898989 is the darkest grey that still clears it here;
// the body sits well clear of that floor on purpose. Inverting the old
// light-theme body grey literally would have landed near the 4.5:1 edge, and
// light-on-dark text is harder to read at a given ratio than dark-on-light —
// thin strokes bloom against the dark ground — so the dark theme is set with
// more contrast than its light counterpart, not the same amount.
// The title is #F5F5F5 rather than pure white for the same reason: at 15.9:1
// white glares, and dropping a few points costs nothing legible.
const BODY_COLOR = '#A8A8A8'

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
        {/* No `color` in this style object on purpose: an inline colour would
          outrank the `color: transparent` that lets the clipped gradient
          show through, and the name would render flat. */}
        <GradientName
          style={{
            fontFamily: SF_PRO,
            fontSize: TITLE_SIZE,
            fontWeight: 600,
          }}
          className="name-gradient leading-[1.1] tracking-[-0.02em]"
        >
          John Walbolt
        </GradientName>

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
          className="mt-6 leading-[1.55]"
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
            className="underline underline-offset-4 transition-colors hover:text-[#F5F5F5]"
          >
            JohnWalbolt@gmail.com
          </a>
        </p>
      </div>
    </main>
  )
}
