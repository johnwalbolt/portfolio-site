// Holding page while the portfolio is rebuilt. Uses the same type system as
// the previous site (Bebas Kai display, Playfair subhead, Inter for UI) so it
// reads as a deliberate pause rather than a parked domain.

const TITLE_EM_RATIO = 4.664 // "JOHN WALBOLT" in Bebas Kai, measured
const TITLE_WIDTH = 90
const MIN_TITLE_FONT_PX = 42

const TITLE_FONT_SIZE = `max(${MIN_TITLE_FONT_PX}px, calc(${TITLE_WIDTH}cqw / ${TITLE_EM_RATIO}))`
const SUBHEAD_FONT_SIZE = `calc(${TITLE_FONT_SIZE} / 3.6)`

export default function Holding() {
  return (
    <main
      className="flex min-h-screen w-full flex-col items-center justify-center px-6 py-24"
      style={{ containerType: 'inline-size' }}
    >
      <h1
        className="whitespace-nowrap text-center font-display leading-[0.8] text-[#F40014]"
        style={{ fontSize: TITLE_FONT_SIZE }}
      >
        JOHN WALBOLT
      </h1>

      <p
        className="mt-6 max-w-[26ch] text-center font-serif leading-[1.15] text-[#222222] md:mt-8"
        style={{ fontSize: SUBHEAD_FONT_SIZE }}
      >
        A new portfolio is on the way.
      </p>

      <div className="mt-10 flex flex-col items-center gap-3 font-sans text-sm text-neutral-500 sm:flex-row sm:gap-6 md:mt-12">
        <a
          href="mailto:johnwalbolt@gmail.com"
          className="underline underline-offset-4 transition-colors hover:text-[#F40014]"
        >
          johnwalbolt@gmail.com
        </a>
        <a
          href="https://linkedin.com/in/johnwalbolt"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 transition-colors hover:text-[#F40014]"
        >
          LinkedIn
        </a>
      </div>
    </main>
  )
}
