import { z } from "zod";

const EMAIL_LOCAL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const DOMAIN_LABEL_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
const TLD_REGEX = /^(?:[a-zA-Z]{2,}|xn--[a-zA-Z0-9-]{2,})$/;
const DUMMY_MOBILE_NUMBERS = new Set(["9876543210", "6789012345"]);

  export function isValidStandardEmail(value: string): boolean {
    const trimmed = value.trim();
      if (!trimmed || trimmed.length > 254 || /\s/.test(trimmed)) {
        return false;
      }

        const parts = trimmed.split("@");
        if (parts.length !== 2) {
          return false;
        }

          const [local, domain] = parts;
          if (
            !local ||
            local.length > 64 ||
            local.startsWith(".") ||
            local.endsWith(".") ||
            local.includes("..") ||
            !EMAIL_LOCAL_REGEX.test(local)
          ) {
            return false;
          }

            if (!domain || domain.length > 253 || domain.includes("..")) {
              return false;
            }

              const labels = domain.split(".");
              if (labels.length < 2) {
                return false;
              }

                if (!labels.every((label) => DOMAIN_LABEL_REGEX.test(label))) {
                  return false;
                }

                const tld = labels[labels.length - 1];
                return TLD_REGEX.test(tld);
              }

              export function isValidPhoneNumber(value: string): boolean {
                const trimmed = value.trim();
                if (!/^[6-9]\d{9}$/.test(trimmed)) {
                  return false;
                }

                // Reject repeated identical digits (e.g. 9999999999) and common dummy sequences
                if (/^(\d)\1{9}$/.test(trimmed) || DUMMY_MOBILE_NUMBERS.has(trimmed)) {
                  return false;
                }

                return true;
              }

              export const emailSchema = z
                .string()
                .trim()
                .min(1, "Email address is required.")
                .max(254, "Email address must be 254 characters or fewer.")
                .email("Please enter a valid email address.")
                .refine(
                  isValidStandardEmail,
                  "Please enter a valid email address (e.g. name@example.com).",
                );

              export const phoneSchema = z
                .string()
                .trim()
                .min(1, "Mobile number is required.")
                .regex(/^\d+$/, "Mobile number must contain only digits (no letters or special characters).")
                .length(10, "Mobile number must be exactly 10 digits.")
                .refine(
                  isValidPhoneNumber,
                  "Please enter a valid working 10-digit mobile number.",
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
