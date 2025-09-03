import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Schema imports
import { 
  createEnvelopeUploadInputSchema,
  updateEnvelopeProcessingInputSchema,
  getEnvelopeUploadsQuerySchema,
  createQrCodeSessionInputSchema
} from './schema';

// Handler imports
import { createEnvelopeUpload } from './handlers/create_envelope_upload';
import { getEnvelopeUploads } from './handlers/get_envelope_uploads';
import { getEnvelopeUploadById } from './handlers/get_envelope_upload_by_id';
import { updateEnvelopeProcessing } from './handlers/update_envelope_processing';
import { createQrCodeSession } from './handlers/create_qr_code_session';
import { getQrCodeSession } from './handlers/get_qr_code_session';
import { deactivateQrCodeSession } from './handlers/deactivate_qr_code_session';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check endpoint
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Envelope upload endpoints
  createEnvelopeUpload: publicProcedure
    .input(createEnvelopeUploadInputSchema)
    .mutation(({ input }) => createEnvelopeUpload(input)),

  getEnvelopeUploads: publicProcedure
    .input(getEnvelopeUploadsQuerySchema.optional())
    .query(({ input }) => getEnvelopeUploads(input)),

  getEnvelopeUploadById: publicProcedure
    .input(z.number())
    .query(({ input }) => getEnvelopeUploadById(input)),

  updateEnvelopeProcessing: publicProcedure
    .input(updateEnvelopeProcessingInputSchema)
    .mutation(({ input }) => updateEnvelopeProcessing(input)),

  // QR code session endpoints
  createQrCodeSession: publicProcedure
    .input(createQrCodeSessionInputSchema)
    .mutation(({ input }) => createQrCodeSession(input)),

  getQrCodeSession: publicProcedure
    .input(z.string())
    .query(({ input }) => getQrCodeSession(input)),

  deactivateQrCodeSession: publicProcedure
    .input(z.string())
    .mutation(({ input }) => deactivateQrCodeSession(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();