import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const schedulerImage = PlaceHolderImages.find(p => p.id === 'scheduler-window');
const monitorImage = PlaceHolderImages.find(p => p.id === 'monitor-window');

const Step = ({ number, title, description }: { number: number, title: string, description: string }) => (
  <li className="flex items-start space-x-4">
    <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 font-bold rounded-full bg-primary text-primary-foreground">
      {number}
    </div>
    <div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-foreground/70">{description}</p>
    </div>
  </li>
);

const ImageFrame = ({ src, alt, hint }: { src: string, alt: string, hint: string }) => (
  <div className="mt-10 overflow-hidden rounded-lg shadow-2xl bg-card border">
    <div className="p-2 bg-muted/30 border-b flex items-center space-x-1.5">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
    </div>
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      className="object-cover w-full h-auto"
      data-ai-hint={hint}
    />
  </div>
)

export function HowItWorks() {
  return (
    <section className="py-20 bg-background md:py-24">
      <div className="container">
        <div className="max-w-2xl mx-auto mb-16 text-center">
          <h2 className="text-3xl font-bold md:text-4xl font-headline">How does it work?</h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="text-2xl font-bold font-headline">Job Scheduler</h3>
            <p className="mt-4 text-lg text-foreground/70">
              Do you want to automate tasks but don't want to handle all the complicated job scheduling part?
            </p>
            <ul className="mt-8 space-y-6">
              <Step number={1} title="Set your schedule" description="We support time intervals and cron expressions." />
              <Step number={2} title="Define the target URL" description="It can be a webhook or any API endpoint that runs your job function." />
              <Step number={3} title="We handle the rest" description="We will send an HTTP request to your Target URL according to the schedule. It just works." />
            </ul>
          </div>
          {schedulerImage && <ImageFrame src={schedulerImage.imageUrl} alt={schedulerImage.description} hint={schedulerImage.imageHint} />}
        </div>
        
        <div className="grid items-center gap-12 mt-20 lg:grid-cols-2 lg:gap-20">
          <div className="lg:order-2">
            <h3 className="text-2xl font-bold font-headline">Job Monitoring</h3>
            <p className="mt-4 text-lg text-foreground/70">
              Have you lost data, money or customers because your cron jobs stopped running?
            </p>
            <ul className="mt-8 space-y-6">
              <Step number={1} title="You set up your monitor" description="Creating and integrating a new monitor with your job is a breeze." />
              <Step number={2} title="We continuously monitor" description="After your job makes the first ping we will start monitoring your job according to the schedule." />
              <Step number={3} title="We send you alerts" description="If your job fails to run on schedule or runs longer than it should we will notify you. We support Email, Slack, SMS, Webhook and PagerDuty integrations." />
            </ul>
          </div>
          {monitorImage && <div className="lg:order-1"><ImageFrame src={monitorImage.imageUrl} alt={monitorImage.description} hint={monitorImage.imageHint} /></div>}
        </div>
      </div>
    </section>
  );
}
