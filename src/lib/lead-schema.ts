import { z } from "zod";

const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.(?:[a-zA-Z]{2,}|xn--[a-zA-Z0-9-]{2,})$/;
const PHONE_FORMAT_REGEX = /^\+?\(?\d[\d\s().-]*\d$/;

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!PHONE_FORMAT_REGEX.test(trimmed) || /\(\s*\)/.test(trimmed)) {
    return false;
  }

  let parenDepth = 0;
  for (const ch of trimmed) {
    if (ch === "(") parenDepth += 1;
    else if (ch === ")") parenDepth -= 1;
    if (parenDepth < 0 || parenDepth > 1) return false;
  }
  if (parenDepth !== 0) {
    return false;
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return false;
  }

  // Reject obviously fake repeated digits like 0000000000 or 9999999999
  if (/^(\d)\1+$/.test(digits)) {
    return false;
  }

  if (trimmed.startsWith("+91")) {
    const localDigits = digits.slice(2);
    if (localDigits.length !== 10 || localDigits.startsWith("0") || /^(\d)\1+$/.test(localDigits)) {
      return false;
    }
  } else if (!trimmed.startsWith("+") && digits.length === 10 && digits.startsWith("0")) {
    return false;
  } else if (digits.length > 10 && /^(\d)\1+$/.test(digits.slice(-10))) {
    return false;
  }

  return true;
}

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required.")
  .max(255, "Email address must be 255 characters or fewer.")
  .email("Please enter a valid email address.")
  .refine(
    (value) => !value.includes("..") && EMAIL_FORMAT_REGEX.test(value),
    "Please enter a valid email address.",
  );

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Phone number is required.")
  .max(40, "Phone number must be 40 characters or fewer.")
  .refine(
    isValidPhoneNumber,
    "Please enter a valid phone number (10–15 digits, e.g. +91 98765 43210).",
  );

export const leadFormSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  email: emailSchema,
  phone: phoneSchema,
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  preferred_plan: z.string().trim().max(120).optional().or(z.literal("")),
  source: z.string().trim().max(120).optional().or(z.literal("")),
  utm_source: z.string().trim().max(120).optional().or(z.literal("")),
  utm_medium: z.string().trim().max(120).optional().or(z.literal("")),
  utm_campaign: z.string().trim().max(120).optional().or(z.literal("")),
  page_url: z.string().trim().url().max(2048),
  referrer: z.string().trim().max(2048).optional().or(z.literal("")),
  honeypot: z.string().trim().max(0).optional().or(z.literal("")),
});

export type LeadFormInput = z.infer<typeof leadFormSchema>;
