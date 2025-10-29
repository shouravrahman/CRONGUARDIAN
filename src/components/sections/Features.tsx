import { Clock, HeartPulse, BellRing, Users, BarChart, FileText, BrainCircuit } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: 'Job scheduling',
    description: 'Schedule jobs by using any time interval or cron expression.',
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: 'Job monitoring',
    description: 'Set up one-click uptime and running time monitoring for your recurring jobs.',
  },
  {
    icon: <BellRing className="h-8 w-8 text-primary" />,
    title: 'Instant alerts',
    description: 'Get instant alerts if your jobs fail or run longer than expected.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Team support',
    description: 'Invite and collaborate with your team members using a shared dashboard.',
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Metric insights',
    description: 'Get rich analytics on critical metrics of your jobs and monitors.',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Access to logs',
    description: 'Easy access to your logs. All in one place nicely organized.',
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'Smart Failure Analysis',
    description: 'Use AI to get insights and suggested fixes for job failures from logs.',
  },
];

export function Features() {
  return (
    <section id="features" className="container py-20 md:py-24">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold md:text-4xl font-headline">What's included?</h2>
        <p className="mt-4 text-lg text-foreground/70">
          Everything you need to schedule and monitor your recurring jobs without writing any code. Focus on your application, and we will handle the scheduling part.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <Card key={index} className="bg-card/50">
            <CardHeader>
              {feature.icon}
              <CardTitle className="mt-4">{feature.title}</CardTitle>
              <CardDescription className="mt-2">{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
