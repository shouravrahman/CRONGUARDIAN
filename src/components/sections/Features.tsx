import { Clock, HeartPulse, BellRing, Users, BarChart, FileText, BrainCircuit } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: 'Flexible Job Scheduling',
    description: 'Schedule jobs with any time interval or cron expression. Ultimate flexibility for your automation needs.',
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: 'Real-Time Uptime Monitoring',
    description: 'Set up one-click uptime and performance monitoring. Know instantly when your jobs are in trouble.',
  },
  {
    icon: <BellRing className="h-8 w-8 text-primary" />,
    title: 'Instant Failure Alerts',
    description: 'Get immediate alerts if jobs fail or run longer than expected. Never miss a critical failure again.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Collaborative Team Support',
    description: 'Invite and collaborate with your team members in a single, shared dashboard. Work better, together.',
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Insightful Analytics',
    description: 'Get rich analytics on critical metrics for your jobs and monitors. Make data-driven decisions.',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Centralized Log Management',
    description: 'Access all your logs in one organized place. Stop hunting for logs across different systems.',
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Failure Analysis',
    description: 'Leverage AI to get insights and suggested fixes for job failures, turning problems into solutions faster.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold md:text-4xl font-headline">Everything you need, nothing you don’t.</h2>
        <p className="mt-4 text-lg text-foreground/70">
          Focus on building your application. We'll handle the complexities of scheduling, monitoring, and alerting, so you can focus on what matters most.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <Card key={index} className="transition-all duration-300 bg-card/50 hover:shadow-lg hover:-translate-y-1">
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
