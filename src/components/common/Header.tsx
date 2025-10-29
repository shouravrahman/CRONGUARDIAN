import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <span className="font-bold">CronGuardian</span>
          </Link>
        </div>
        <nav className="hidden flex-1 items-center space-x-6 text-sm font-medium md:flex">
          <Link href="/#pricing" className="text-foreground/60 transition-colors hover:text-foreground/80">Pricing</Link>
          <Link href="/#features" className="text-foreground/60 transition-colors hover:text-foreground/80">Features</Link>
          <Link href="/#faq" className="text-foreground/60 transition-colors hover:text-foreground/80">FAQ</Link>
          <Link href="#" className="text-foreground/60 transition-colors hover:text-foreground/80">Docs</Link>
          <Link href="#" className="text-foreground/60 transition-colors hover:text-foreground/80">Blog</Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Get Started for Free</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
