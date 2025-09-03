import { serial, text, pgTable, timestamp, boolean, pgEnum } from 'drizzle-orm/pg-core';

// Enum for processing status
export const processingStatusEnum = pgEnum('processing_status', ['pending', 'processing', 'completed', 'failed']);

// Envelope uploads table - stores uploaded images and extracted information
export const envelopeUploadsTable = pgTable('envelope_uploads', {
  id: serial('id').primaryKey(),
  image_url: text('image_url').notNull(), // URL to the uploaded image
  original_filename: text('original_filename').notNull(), // Original filename from upload
  extracted_name: text('extracted_name'), // Nullable - extracted recipient name
  extracted_address: text('extracted_address'), // Nullable - extracted address
  processing_status: processingStatusEnum('processing_status').notNull().default('pending'),
  qr_code: text('qr_code'), // Nullable - QR code identifier used for upload
  uploaded_at: timestamp('uploaded_at').defaultNow().notNull(),
  processed_at: timestamp('processed_at'), // Nullable - when processing completed
});

// QR code sessions table - manages upload sessions via QR codes
export const qrCodeSessionsTable = pgTable('qr_code_sessions', {
  id: serial('id').primaryKey(),
  qr_code: text('qr_code').notNull().unique(), // Unique QR code identifier
  session_token: text('session_token').notNull(), // Token for session validation
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  expires_at: timestamp('expires_at').notNull(), // Session expiration time
});

// TypeScript types for the table schemas
export type EnvelopeUpload = typeof envelopeUploadsTable.$inferSelect; // For SELECT operations
export type NewEnvelopeUpload = typeof envelopeUploadsTable.$inferInsert; // For INSERT operations

export type QrCodeSession = typeof qrCodeSessionsTable.$inferSelect; // For SELECT operations
export type NewQrCodeSession = typeof qrCodeSessionsTable.$inferInsert; // For INSERT operations

// Important: Export all tables and relations for proper query building
export const tables = { 
  envelopeUploads: envelopeUploadsTable,
  qrCodeSessions: qrCodeSessionsTable 
};