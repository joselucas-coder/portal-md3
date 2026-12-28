"use server";

import { db } from "@/db";
import { subscribers } from "@/db/schema";

export type NewsletterState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribeNewsletter(
  _prevState: NewsletterState,
  formData: FormData
): Promise<NewsletterState> {
  const rawEmail = String(formData.get("email") ?? "");
  const email = rawEmail.trim().toLowerCase();

  if (!EMAIL_REGEX.test(email)) {
    return {
      status: "error",
      message: "Digite um endereço de e-mail válido.",
    };
  }

  try {
    const inserted = await db
      .insert(subscribers)
      .values({ email })
      .onConflictDoNothing({ target: subscribers.email })
      .returning({ id: subscribers.id });

    if (inserted.length === 0) {
      return {
        status: "error",
        message: "Esse e-mail já está inscrito no MD3 Semanal.",
      };
    }

    return {
      status: "success",
      message: "Inscrição confirmada! Você já está no MD3 Semanal.",
    };
  } catch {
    return {
      status: "error",
      message: "Não foi possível concluir a inscrição agora. Tente novamente.",
    };
  }
}