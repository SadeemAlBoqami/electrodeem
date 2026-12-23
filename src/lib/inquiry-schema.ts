import { z } from 'zod';
const requiredText = z.string().trim().min(1).max(5000);
export const inquirySchema = z.object({
  fullName: z.string().trim().min(2).max(250),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(250).optional(),
  clientType: z.enum(['0','1','2','3','4']),
  projectTitle: z.string().trim().min(1).max(250),
  service: z.string().trim().min(1).max(40),
  description: requiredText,
  problem: requiredText,
  expected: requiredText,
  existing: z.string().trim().max(250).optional(),
  budget: z.enum(['0','1','2','3','4','5','6']),
  timeline: z.enum(['0','1','2','3'])
});
export type InquiryInput = z.infer<typeof inquirySchema>;
