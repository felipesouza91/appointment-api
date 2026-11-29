import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.url().min(1),
  TOKEN_SECRET: z.string().min(64),
  TOKEN_EXPIRATION_TIME: z.coerce.number().min(1),
  COOKIE_SECRET: z.string(),
  COOKIE_EXPIRATION_TIME: z.coerce.number().min(1),
  PROFILE: z.string().default(process.env.NODE_ENV ?? "DEV"),
  ALLOWED_ORIGINS: z.preprocess((val: string) => {
    return val.split(",");
  }, z.array(z.string())),
});

export const appEnv = envSchema.parse(process.env);
