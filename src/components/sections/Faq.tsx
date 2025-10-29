import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from 'next/link';

const faqs = [
  {
    question: "How does CronGuardian scheduler work?",
    answer: "With the scheduler, you specify the job schedule and target URL. We make an HTTP request to your target URL according to your schedule. The schedule can be any time interval or cron expression. Of course, you can customize HTTP requests."
  },
  {
    question: "How does CronGuardian monitoring work?",
    answer: "For each job, you create a monitor and get a unique URL. You use this URL to make an HTTP request from your cron job. When you make a request, CronGuardian knows when your job should run next based on the monitor schedule. If your cron job doesn't run on time or runs longer than expected, we alert you."
  },
  {
    question: "How reliable is CronGuardian?",
    answer: "Our infrastructure is built on top of major cloud providers like AWS and Google Cloud for maximum reliability. Schedulers run in a serverless environment, and monitoring servers are distributed globally to ensure high availability. We use CronGuardian to monitor our own critical systems."
  },
  {
    question: "Who built CronGuardian?",
    answer: "CronGuardian is built by a passionate team of developers dedicated to making life easier for fellow engineers. You can follow our journey and get updates on Twitter."
  }
];

export function Faq() {
  return (
    <section id="faq" className="py-20 md:py-24 bg-muted/30">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-bold md:text-4xl font-headline">Frequently Asked Questions</h2>
        </div>
        <Accordion type="single" collapsible className="w-full mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-foreground/70">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold">Do you have other questions?</h3>
          <p className="mt-2 text-foreground/70">
            If we missed anything, feel free to{' '}
            <Link href="#" className="text-primary hover:underline">
              reach out
            </Link>
            . We'll do our best to get back to you as soon as possible.
          </p>
        </div>
      </div>
    </section>
  );
}
