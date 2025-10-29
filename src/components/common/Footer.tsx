import { ShieldCheck, Twitter, Github } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="md:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <ShieldCheck className="w-6 h-6 text-primary" />
              <span className="font-bold">CronGuardian</span>
            </Link>
          </div>
          <div>
            <h4 className="font-semibold">Learn more</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="#" className="text-sm text-foreground/70 hover:text-foreground">API</Link></li>
              <li><Link href="#" className="text-sm text-foreground/70 hover:text-foreground">Status</Link></li>
              <li><Link href="#" className="text-sm text-foreground/70 hover:text-foreground">Blog</Link></li>
              <li><Link href="#" className="text-sm text-foreground/70 hover:text-foreground">Terms & Privacy</Link></li>
              <li><Link href="#" className="text-sm text-foreground/70 hover:text-foreground">Cron Generator</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Community</h4>
            <ul className="mt-4 space-y-2">
               <li><Link href="#" className="text-sm text-foreground/70 hover:text-foreground flex items-center gap-2"><Twitter className="w-4 h-4" /> Twitter</Link></li>
               <li><Link href="#" className="text-sm text-foreground/70 hover:text-foreground flex items-center gap-2"><Github className="w-4 h-4" /> GitHub</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 mt-8 text-sm text-center border-t text-foreground/60">
          © {new Date().getFullYear()} CronGuardian, LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
