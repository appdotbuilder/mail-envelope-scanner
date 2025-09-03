import { z } from 'zod';

// Envelope upload schema
export const envelopeUploadSchema = z.object({
  id: z.number(),
  image_url: z.string(),
  original_filename: z.string(),
  extracted_name: z.string().nullable(),
  extracted_address: z.string().nullable(),
  processing_status: z.enum(['pending', 'processing', 'completed', 'failed']),
  qr_code: z.string().nullable(), // QR code used for uploading
  uploaded_at: z.coerce.date(),
  processed_at: z.coerce.date().nullable(),
});

export type EnvelopeUpload = z.infer<typeof envelopeUploadSchema>;

// Input schema for creating envelope uploads
export const createEnvelopeUploadInputSchema = z.object({
  image_url: z.string().url(), // Validate URL format
  original_filename: z.string().min(1),
  qr_code: z.string().optional(), // Optional QR code identifier
});

export type CreateEnvelopeUploadInput = z.infer<typeof createEnvelopeUploadInputSchema>;

// Input schema for updating envelope processing results
export const updateEnvelopeProcessingInputSchema = z.object({
  id: z.number(),
  extracted_name: z.string().nullable().optional(),
  extracted_address: z.string().nullable().optional(),
  processing_status: z.enum(['pending', 'processing', 'completed', 'failed']).optional(),
});

export type UpdateEnvelopeProcessingInput = z.infer<typeof updateEnvelopeProcessingInputSchema>;

// QR code session schema for tracking upload sessions
export const qrCodeSessionSchema = z.object({
  id: z.number(),
  qr_code: z.string(),
  session_token: z.string(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  expires_at: z.coerce.date(),
});

export type QrCodeSession = z.infer<typeof qrCodeSessionSchema>;

// Input schema for creating QR code sessions
export const createQrCodeSessionInputSchema = z.object({
  qr_code: z.string().min(1),
  session_token: z.string().min(1),
  expires_at: z.coerce.date(),
});

export type CreateQrCodeSessionInput = z.infer<typeof createQrCodeSessionInputSchema>;

// Query schemas for filtering
export const getEnvelopeUploadsQuerySchema = z.object({
  qr_code: z.string().optional(),
  processing_status: z.enum(['pending', 'processing', 'completed', 'failed']).optional(),
  limit: z.number().int().positive().optional(),
  offset: z.number().int().nonnegative().optional(),
});

export type GetEnvelopeUploadsQuery = z.infer<typeof getEnvelopeUploadsQuerySchema>;