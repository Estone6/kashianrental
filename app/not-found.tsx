import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-px mx-auto max-w-6xl py-20">
      <h1 className="font-display text-3xl font-semibold text-white">
        Page not found
      </h1>
      <p className="mt-4 max-w-xl text-white/70">
        The page you’re looking for doesn’t exist. If you want to book a self
        drive car in Varanasi, check our fleet and message us on WhatsApp.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/cars">View cars</Button>
        <Button
          href="/"
          variant="secondary"
        >
          Go home
        </Button>
      </div>
    </section>
  );
}
