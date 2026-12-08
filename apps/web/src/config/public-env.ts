import { z } from 'zod';

const publicEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:3001'),
  // Parsed from the literal strings because z.coerce.boolean() reads "false" as true.
  NEXT_PUBLIC_FACEBOOK_LOGIN_ENABLED: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
});

export const publicEnv = publicEnvSchema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_FACEBOOK_LOGIN_ENABLED:
    process.env.NEXT_PUBLIC_FACEBOOK_LOGIN_ENABLED,
});
