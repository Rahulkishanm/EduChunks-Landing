import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Cpu, Infinity, Zap } from 'lucide-react';

const features = [
  {
    icon: <Cpu className="w-8 h-8 text-primary" />,
    title: 'AI-Powered Simplification',
    description:
      'Our AI analyzes complex texts and extracts the core concepts, presenting them in a clear and concise way.',
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: 'Engaging & Interactive',
    description:
      'Content is structured to be interactive, making learning an active process, not a passive one.',
  },
  {
    icon: <Infinity className="w-8 h-8 text-primary" />,
    title: 'Infinite Learning Stream',
    description:
      'AI adapts content for an infinite scrolling experience, keeping you engaged and in a state of flow.',
  },
];

export function Features() {
  return (
    <section className="w-full py-16 md:py-24 bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">
            Why EduChunks?
          </h2>
          <p className="text-lg text-muted-foreground mt-4">
            We're revolutionizing the way you learn from dense material.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <Card
              key={i}
              className="flex flex-col items-center text-center p-6 md:p-8 bg-card shadow-lg hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="mb-4 bg-primary/10 p-4 rounded-full">
                {feature.icon}
              </div>
              <CardHeader className="p-0">
                <CardTitle className="font-headline text-xl">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardDescription className="mt-2 text-base">
                {feature.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
