// Starting point for the rebuilt site.

const TITLE_SIZE = '48pt' // 64px
const SUBHEAD_SIZE = '18pt' // 24px

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center px-6 py-24">
      <h1
        className="text-center font-display font-medium leading-[1.1] tracking-tight text-[#F40014]"
        style={{ fontSize: TITLE_SIZE }}
      >
        John Walbolt
      </h1>

      <p
        className="mt-5 max-w-[30ch] text-center font-serif leading-[1.25] text-[#222222]"
        style={{ fontSize: SUBHEAD_SIZE }}
      >
        A new portfolio is on the way.
      </p>

      <div className="mt-10 flex flex-col items-center gap-3 font-sans text-sm text-neutral-500 sm:flex-row sm:gap-6">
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
