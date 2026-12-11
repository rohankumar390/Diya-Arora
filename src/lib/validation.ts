import { z } from 'zod';

export const ENQUIRY_CATEGORIES = [
  'Emotional well-being enquiry',
  'Life counselling',
  'Relationship coaching',
  'Tarot card reading',
  'Akashic Records reading',
  'Astrology',
  'Numerology',
  'Palm reading',
  'Face reading',
  'Pranic healing',
  'Vastu consultation',
  'Crystal guidance',
  'General enquiry',
] as const;

export type EnquiryCategory = (typeof ENQUIRY_CATEGORIES)[number];

export const APPROVED_ENQUIRY_CATEGORIES = new Set<EnquiryCategory>([
  'General enquiry',
]);

export function countUrlsInText(text: string): number {
  return (text.match(/https?:\/\/[^\s]+/gi) || []).length;
}

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Full name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .max(160, 'Email address must be 160 characters or fewer.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .max(24, 'Phone number must be 24 characters or fewer.')
    .refine(
      (val) => val === '' || /^[+\d\s()-]{7,24}$/.test(val),
      'Please enter a valid phone number or leave this field blank.'
    )
    .optional()
    .default(''),
  category: z.enum(ENQUIRY_CATEGORIES, {
    message: 'Please select an enquiry topic.',
  }),
  message: z
    .string()
    .trim()
    .max(2000, 'Message must be 2000 characters or fewer.')
    .refine(
      (val) => val === '' || val.length >= 10,
      'If adding a message, please include at least 10 characters or leave it blank.'
    )
    .refine(
      (val) => countUrlsInText(val) <= 2,
      'Please keep general enquiry messages focused without multiple external links.'
    )
    .optional()
    .default(''),
  privacyAccepted: z.boolean().refine((val) => val === true, {
    message:
      'Please acknowledge the privacy notice and confirm no sensitive health records are included.',
  }),
  // Honeypot field: bots often auto-fill this hidden field; humans leave it blank
  website: z.string().max(0, 'Invalid submission.').optional().default(''),
});

export type EnquiryFormInput = z.input<typeof enquirySchema>;
export type EnquiryFormValues = z.infer<typeof enquirySchema>;
