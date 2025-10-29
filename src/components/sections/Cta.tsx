import { Button } from '@/components/ui/button';

export function Cta() {
  return (
    <section className="py-20 md:py-32">
      <div className="container text-center">
        <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl font-headline">
          Let's get your first scheduler up and running.
        </h2>
        <p className="mt-4 text-lg text-foreground/70">
          It takes less than a minute.
        </p>
        <div className="mt-8">
          <Button size="lg">
            Get Started
          </Button>
        </div>
      </div>
    </section>
  );
}
