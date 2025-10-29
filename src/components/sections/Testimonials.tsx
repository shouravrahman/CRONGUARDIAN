import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const tomImage = PlaceHolderImages.find(p => p.id === 'tom-redman');
const philImage = PlaceHolderImages.find(p => p.id === 'phil-manavopoulos');

const testimonials = [
  {
    quote: "CronGuardian helped me track down and fix a rare bug when it immediately notified me of a cron failure. With that real-time alert, I was able to hop on the server, fix the bug and make the world right again. Thanks CronGuardian! ❤️",
    author: "Tom Redman",
    title: "Product Manager, Buffer",
    image: tomImage,
  },
  {
    quote: "Monitoring cron jobs is usually approached like security: by the time you realise you need it it's too late. CronGuardian helped me identify failing cron jobs within the first week of setting it up. Do yourself a favour and sign up before you realise that some critical jobs are silently failing in the background!",
    author: "Philip Manavopoulos",
    title: "CEO, Doorbell.io",
    image: philImage,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-24 bg-muted/30">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-none bg-transparent">
              <CardContent className="p-0">
                <blockquote className="text-lg italic text-foreground/80">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center mt-6">
                  {testimonial.image && (
                     <Image
                        src={testimonial.image.imageUrl}
                        alt={testimonial.author}
                        width={48}
                        height={48}
                        className="rounded-full"
                        data-ai-hint={testimonial.image.imageHint}
                      />
                  )}
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-foreground/60">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
