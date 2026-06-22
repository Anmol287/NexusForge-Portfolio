"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().optional(),
  content: z.string().min(10, "Message must be at least 10 characters"),
});

export async function submitContact(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const parsed = contactSchema.safeParse(data);

    if (!parsed.success) {
      const errorMessage = parsed.error.issues?.[0]?.message || "Validation failed";
      return { success: false, message: errorMessage };
    }

    await prisma.message.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        content: parsed.data.content,
        status: "Unread",
      },
    });

    return { success: true, message: "Your message has been sent successfully!" };
  } catch (error) {
    console.error("Contact Form Error:", error);
    return { success: false, message: "Something went wrong. Please try again." };
  }
}
