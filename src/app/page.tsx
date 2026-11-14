// Starting point for the rebuilt site.

const TITLE_SIZE = '48pt' // 64px

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center px-6 py-24">
      {/* Gradient runs red -> orange. Both stops clear 3:1 against white,
          which is the WCAG AA bar for text this size; brighter oranges
          (#FF6A00 and up) drop below it. */}
      <h1
        className="bg-gradient-to-r from-[#F40014] to-[#FF4E00] bg-clip-text text-center font-display font-medium leading-[1.1] tracking-tight text-transparent"
        style={{ fontSize: TITLE_SIZE }}
      >
        John Walbolt
      </h1>

      <a
        href="mailto:johnwalbolt@gmail.com"
        className="mt-6 font-sans text-sm text-neutral-500 underline underline-offset-4 transition-colors hover:text-[#F40014]"
      >
        johnwalbolt@gmail.com
      </a>
    </main>
  )
}
