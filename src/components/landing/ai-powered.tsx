import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AiPowered() {
  const aiImage = PlaceHolderImages.find((p) => p.id === 'ai-feature-image');
  return (
    <section className="py-16 md:py-24">
      <div className="container grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="relative h-80 lg:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl group">
          {aiImage && (
            <Image
              src={aiImage.imageUrl}
              alt={aiImage.description}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
              data-ai-hint={aiImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
        </div>
        <div className="flex flex-col gap-6">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">
            Your Personal AI Tutor, Available 24/7
          </h2>
          <p className="text-lg text-muted-foreground">
            EduChunks uses advanced AI to break down dense literature into
            bite-sized, easy-to-understand pieces. It's like having a friend
            explain a complex topic to you, but one that's always available and
            never gets tired.
          </p>
          <p className="text-lg text-muted-foreground">
            Our AI also adapts the content into an infinite scroll format,
            creating a seamless and engaging learning experience that keeps you
            in the flow, making learning feel less like a chore and more like
            discovery.
          </p>
        </div>
      </div>
    </section>
  );
}
