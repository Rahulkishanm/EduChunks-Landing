'use server';

import { z } from 'zod';

export type FormState =
  | {
      message: string;
      status: 'success' | 'error';
      fieldErrors?: Record<string, string[] | undefined>;
    }
  | {
      message: string;
      status: undefined;
      fieldErrors?: Record<string, string[] | undefined>;
    };

const emailSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

export async function requestDemo(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = emailSchema.safeParse({
    email: formData.get('email'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid email. Please try again.',
      status: 'error',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const email = validatedFields.data.email;
  console.log(
    `Demo request from: ${email}. Mock email sent to enquire@educhunks.com`
  );

  // In a real app, you'd send an email here.
  // e.g. await sendEmail({ to: 'enquire@educhunks.com', from: email, ... })

  return {
    message: "Thank you! We've received your request and will be in touch soon.",
    status: 'success',
  };
}

export async function submitCareerInquiry(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = emailSchema.safeParse({
    email: formData.get('email'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid email. Please try again.',
      status: 'error',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const email = validatedFields.data.email;
  console.log(
    `Career inquiry from: ${email}. Mock email sent to hr@educhunks.com`
  );

  // In a real app, you'd send an email here.

  return {
    message:
      "Thank you for your interest! We'll contact you about future opportunities.",
    status: 'success',
  };
}
