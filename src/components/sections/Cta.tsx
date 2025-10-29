import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Cta() {
  return (
    <section className="py-20 md:py-32">
      <div className="container text-center">
        <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl font-headline">
          Ready to Take Control of Your Cron Jobs?
        </h2>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-foreground/70">
          Stop worrying about silent failures and complex infrastructure. Get your first monitor up and running in less than a minute.
        </p>
        <div className="mt-8">
          <Button asChild size="lg">
            <Link href="/signup">Start Your Free Trial</Link>
          </Button>
           <p className="mt-3 text-sm text-foreground/60">7-day free trial. No credit card required.</p>
        </div>
      </div>
    </section>
  );
}
