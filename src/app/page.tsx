import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { AiPowered } from '@/components/landing/ai-powered';
import { Cta } from '@/components/landing/cta';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <AiPowered />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
