import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="container py-12 md:py-24">
      <div className="mx-auto flex flex-col items-center text-center gap-6 max-w-3xl">
        <Badge
          variant="outline"
          className="text-sm py-1 px-3 border-primary/50 text-primary mx-auto"
        >
          Launching Soon
        </Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tighter">
          Complex Books, <span className="text-primary">Simplified</span>.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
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
    </section>
  );
}
