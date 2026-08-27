import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
  password: z.string().min(1, "Informe sua senha."),
  manterConectado: z.boolean().optional(),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome."),
  email: z.string().trim().email("Informe um e-mail válido."),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
});
export type SignupInput = z.infer<typeof signupSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
});
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"],
  });
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const captacaoSchema = z.object({
  estado: z.string().min(1, "Selecione um estado."),
  cidade: z.string().min(1, "Selecione uma cidade."),
  bairro: z.string().optional(),
  nicho: z.string().trim().min(2, "Selecione ou digite um nicho."),
  quantidade: z.union([z.literal(10), z.literal(25), z.literal(50), z.literal(100)]),
  statusFiltro: z.enum(["sem_site", "com_site", "todos"]),
});
export type CaptacaoInput = z.infer<typeof captacaoSchema>;

export const profileSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome."),
});
export type ProfileInput = z.infer<typeof profileSchema>;

export const preferencesSchema = z.object({
  whatsappMessageTemplate: z.string().trim().min(10, "A mensagem é muito curta."),
  defaultQuantidade: z.union([z.literal(10), z.literal(25), z.literal(50), z.literal(100)]),
  defaultEstado: z.string().optional(),
  defaultCidade: z.string().optional(),
  defaultNicho: z.string().optional(),
});
export type PreferencesInput = z.infer<typeof preferencesSchema>;

export const leadNotesSchema = z.object({
  leadId: z.string().uuid(),
  notes: z.string().max(2000, "Nota muito longa."),
});

export const leadCrmStatusSchema = z.object({
  leadId: z.string().uuid(),
  crmStatus: z.enum([
    "novo", "contato_realizado", "respondeu", "interessado",
    "proposta_enviada", "cliente", "sem_interesse",
  ]),
});
