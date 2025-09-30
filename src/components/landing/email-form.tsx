'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { FormState } from '@/app/actions';
import { ArrowRight } from 'lucide-react';

interface EmailFormProps {
  formAction: (prevState: FormState, formData: FormData) => Promise<FormState>;
  buttonText: string;
  placeholder: string;
}

function SubmitButton({ buttonText }: { buttonText: string }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full sm:w-auto shrink-0"
      aria-label={buttonText}
    >
      {pending ? 'Submitting...' : buttonText}
      {!pending && <ArrowRight className="ml-2 h-4 w-4" />}
    </Button>
  );
}

export function EmailForm({
  formAction,
  buttonText,
  placeholder,
}: EmailFormProps) {
  const initialState: FormState = { message: '', status: undefined };
  const [state, dispatch] = useActionState(formAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === 'success') {
      toast({
        title: 'Success!',
        description: state.message,
        variant: 'default',
      });
      formRef.current?.reset();
    } else if (state.status === 'error') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <form
      ref={formRef}
      action={dispatch}
      className="flex flex-col sm:flex-row gap-4 w-full max-w-lg"
    >
      <div className="flex-grow">
        <Input
          type="email"
          name="email"
          placeholder={placeholder}
          required
          className="h-12 text-base"
          aria-label="Email address"
        />
        {state.fieldErrors?.email && (
          <p className="text-destructive text-sm mt-1">
            {state.fieldErrors.email[0]}
          </p>
        )}
      </div>
      <SubmitButton buttonText={buttonText} />
    </form>
  );
}
