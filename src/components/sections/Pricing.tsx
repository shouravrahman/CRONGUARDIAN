import { Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const plans = [
  {
    name: 'Developer',
    price: '$19',
    period: '/mo',
    features: [
      '10 Schedulers',
      '25 Monitors',
      '1 Team Member',
      'Email & Slack alerts',
    ],
    cta: 'Get started',
    popular: false,
    href: '/signup'
  },
  {
    name: 'Startup',
    price: '$49',
    period: '/mo',
    features: [
      '50 Schedulers',
      '100 Monitors',
      '5 Team Members',
      'Email & Slack alerts',
      'SMS alerts',
    ],
    cta: 'Get started',
    popular: true,
    href: '/signup'
  },
  {
    name: 'Business',
    price: '$99',
    period: '/mo',
    features: [
      '150 Schedulers',
      '300 Monitors',
      'Unlimited Team Members',
      'Email & Slack alerts',
      'SMS alerts',
      'Webhook integration',
    ],
    cta: 'Get started',
    popular: false,
    href: '/signup'
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: [
      'Unlimited Schedulers',
      'Unlimited Monitors',
      'Unlimited Team Members',
      'Weekly reports',
      'Priority Support',
    ],
    cta: 'Contact us',
    popular: false,
    href: '#'
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="container py-20 md:py-24">
      <div className="max-w-2xl mx-auto mb-12 text-center">
        <h2 className="text-3xl font-bold md:text-4xl font-headline">Affordable plans for every developer</h2>
        <p className="mt-4 text-lg text-foreground/70">
          All paid plans come with a 7-day free trial. Cancel anytime.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col ${plan.popular ? 'border-primary ring-2 ring-primary' : ''}`}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-foreground/60">{plan.period}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="w-4 h-4 mr-2 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.popular ? 'default' : 'outline'} asChild>
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
