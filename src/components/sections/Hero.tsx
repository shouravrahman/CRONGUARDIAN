import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="container flex flex-col items-center justify-center py-20 md:py-32">
      <div className="max-w-4xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl font-headline">
          The fastest way to schedule and monitor cron jobs
        </h1>
        <p className="mt-6 text-lg text-foreground/80 md:text-xl">
          CronGuardian helps you to easily run any command or script on schedule without managing servers, DevOps, and infrastructure.
        </p>
        <div className="mt-10">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Get Started for Free
          </Button>
        </div>
      </div>
    </section>
  );
}
