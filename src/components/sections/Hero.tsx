import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative py-20 text-center bg-background md:py-32">
      <div className="container z-10 flex flex-col items-center">
        <div className="max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl font-headline">
            Reliable Cron Job Scheduling & Monitoring
          </h1>
          <p className="mt-6 text-lg text-foreground/80 md:text-xl">
            Focus on your code, not your infrastructure. CronGuardian provides a simple, reliable way to schedule and monitor your cron jobs, so you can ship features faster.
          </p>
          <div className="mt-10">
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <Link href="/signup">Start Your 7-Day Free Trial</Link>
            </Button>
            <p className="mt-3 text-sm text-foreground/60">No credit card required.</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-grid-pattern -z-1" style={{ maskImage: 'radial-gradient(ellipse at center, white 20%, transparent 70%)' }}></div>
    </section>
  );
}
