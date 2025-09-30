import { requestDemo } from '@/app/actions';
import { EmailForm } from '@/components/landing/email-form';

export function Cta() {
  //md:py-24 bg-muted/50
  return (
    <section id="demo" className="py-16">
      <div className="container flex flex-col items-center text-center gap-6 px-4 md:px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">
          Ready to See the Future of Learning?
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Sign up to request an early demo of EduChunks. Be among the first to
          experience a revolutionary new way to learn.
        </p>
        <EmailForm
          formAction={requestDemo}
          buttonText="Request Demo"
          placeholder="Enter your email address"
        />
      </div>
    </section>
  );
}
