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
    <section className="py-20 md:py-24">
      <div className="max-w-2xl mx-auto mb-16 text-center">
        <h2 className="text-3xl font-bold md:text-4xl font-headline">Simple Setup, Powerful Results</h2>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="text-2xl font-bold font-headline">Automated Job Scheduling</h3>
          <p className="mt-4 text-lg text-foreground/70">
            Tired of managing complex scheduling infrastructure? Let us handle it.
          </p>
          <ul className="mt-8 space-y-6">
            <Step number={1} title="Set Your Schedule" description="Use simple time intervals or powerful cron expressions." />
            <Step number={2} title="Define Your Target URL" description="Point to any webhook or API endpoint that executes your job." />
            <Step number={3} title="We Handle the Rest" description="Our reliable infrastructure sends HTTP requests on your schedule. It just works." />
          </ul>
        </div>
        {schedulerImage && <ImageFrame src={schedulerImage.imageUrl} alt={schedulerImage.description} hint={schedulerImage.imageHint} />}
      </div>
      
      <div className="grid items-center gap-12 mt-20 lg:grid-cols-2 lg:gap-20">
        <div className="lg:order-2">
          <h3 className="text-2xl font-bold font-headline">Proactive Job Monitoring</h3>
          <p className="mt-4 text-lg text-foreground/70">
            Don't let silent failures cost you money, data, or customer trust.
          </p>
          <ul className="mt-8 space-y-6">
            <Step number={1} title="Create a Monitor" description="Integrating a new monitor with your job is a breeze and takes seconds." />
            <Step number={2} title="We Watch Continuously" description="After the first ping, we monitor your job's pulse according to its schedule." />
            <Step number={3} title="Get Notified Instantly" description="If your job fails or runs too long, we notify you via Email, Slack, SMS, and more." />
          </ul>
        </div>
        {monitorImage && <div className="lg:order-1"><ImageFrame src={monitorImage.imageUrl} alt={monitorImage.description} hint={monitorImage.imageHint} /></div>}
      </div>
    </section>
  );
}
