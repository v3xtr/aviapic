import { z } from 'zod';

export const AuthRegisterSchema = z.object({
    email: z.string(),
    phone: z.string(),
    password: z.string(),
})

export const AuthLoginSchema = z.object({
    email: z.string(),
    password: z.string(),
})

export type TypeAuthRegisterSchema = z.infer<typeof AuthRegisterSchema>
export type TypeAuthLoginSchema = z.infer<typeof AuthLoginSchema>
