import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="on-dark grain relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-paper">
      <div className="container-site py-32">
        <p className="eyebrow text-lime">Error 404</p>
        <h1 className="mt-6 font-display text-display">
          This page didn&apos;t <em className="text-lime">convert</em>.
        </h1>
        <p className="mt-6 max-w-lg text-lede text-mute-dark">
          The link may be old, or the page may not be published yet. Here are better places to go.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/about" variant="ghost-dark">
            More about me
          </Button>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none absolute -bottom-[0.18em] right-0 font-display text-[40vw] leading-none text-paper/[0.04]">
        404
      </p>
    </section>
  );
}
