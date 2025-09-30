import Link from 'next/link';
import { BookOpen, Github, Linkedin, Twitter } from 'lucide-react';
import { submitCareerInquiry } from '@/app/actions';
import { EmailForm } from '@/components/landing/email-form';

export function Footer() {
  return (
    <footer className="py-12 bg-background border-t">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <div className="flex flex-col gap-4 items-start">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-lg font-headline"
            >
              <BookOpen className="h-6 w-6 text-primary" />
              EduChunks
            </Link>
            <p className="text-muted-foreground">Complex Books, Simplified.</p>
            <div className="flex gap-4 mt-2">
              <Link href="#" aria-label="Twitter">
                <Twitter className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="GitHub">
                <Github className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-headline font-semibold text-lg">
              Join Our Mission
            </h3>
            <p className="text-muted-foreground mt-2 mb-4">
              We're looking for passionate individuals to help us change
              education. Interested in a career? Drop your email below.
            </p>
            <EmailForm
              formAction={submitCareerInquiry}
              buttonText="Submit"
              placeholder="your.email@example.com"
            />
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EduChunks. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
