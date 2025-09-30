import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-image');

  return (
    <section className="container grid lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
      <div className="flex flex-col gap-6 items-start">
        <Badge variant="outline" className="text-sm py-1 px-3 border-primary/50 text-primary">
          Launching Soon
        </Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tighter">
          Complex Books, <span className="text-primary">Simplified</span>.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
          EduChunks uses cutting-edge AI to transform dense literature into
          engaging, easy-to-digest content. Learn smarter, not harder.
        </p>
        <a href="#demo">
          <Button size="lg" className="text-lg h-14 px-8">
            Request a Demo
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </a>
      </div>
      <div className="relative h-80 lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl group">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
      </div>
    </section>
  );
}
