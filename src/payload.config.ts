import path from 'path';
import { fileURLToPath } from 'url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { nodemailerAdapter } from '@payloadcms/email-nodemailer';
import { buildConfig } from 'payload';
import { payloadTotp } from 'payload-totp';
import { poolConfig } from '@/admin/database';
import { migrations } from '@/admin/migrations';
import { Users } from '@/admin/Users';

// The admin panel at /admin, built on Payload.
//
// Env (server-only, set in Vercel → Settings → Environment Variables):
//   DATABASE_URL             Supabase connection string (transaction pooler)
//   PAYLOAD_SECRET           long random text that signs the logins. Changing it signs everyone out
//   ADMIN_EMAIL,
//   ADMIN_INITIAL_PASSWORD   the owner's account, created when the panel has no people yet
//   SMTP_*                   the mailbox of the contact form, for "forgot password" emails
//
// The website does not use the panel yet and works without these.
//
// After changing collections or fields, run `npm run panel:migration <name>` and commit the result.
// The live site applies new migrations by itself the first time the panel is opened.

const dirname = path.dirname(fileURLToPath(import.meta.url));

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
const smtpPort = Number(SMTP_PORT) || 465;

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: dirname,
      importMapFile: path.resolve(dirname, 'app/(payload)/admin/importMap.js'),
    },
    meta: { titleSuffix: ' | Techorphic admin', robots: 'noindex, nofollow' },
    // The other choice, Gravatar, would send a code made from each person's email to that service.
    avatar: 'default',
    components: {
      beforeDashboard: ['@/admin/Welcome#Welcome'],
      graphics: { Logo: '@/admin/Logo#Logo', Icon: '@/admin/Logo#Icon' },
    },
  },
  collections: [Users],
  graphQL: { disable: true },
  telemetry: false,
  db: postgresAdapter({
    pool: poolConfig(),
    // Supabase publishes the "public" schema through its web API. This one is not published.
    schemaName: 'payload',
    migrationDir: path.resolve(dirname, 'admin/migrations'),
    prodMigrations: migrations,
    push: false,
    disableCreateDatabase: true,
  }),
  ...(SMTP_HOST &&
    SMTP_USER &&
    SMTP_PASS && {
      email: nodemailerAdapter({
        defaultFromAddress: SMTP_USER,
        defaultFromName: 'Techorphic Admin',
        skipVerify: true,
        transportOptions: {
          host: SMTP_HOST,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: SMTP_USER, pass: SMTP_PASS },
        },
      }),
    }),
  onInit: async (payload) => {
    const { ADMIN_EMAIL, ADMIN_INITIAL_PASSWORD } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_INITIAL_PASSWORD) return;
    const { totalDocs } = await payload.count({ collection: 'users' });
    if (totalDocs) return;
    await payload.create({
      collection: 'users',
      data: { name: 'Owner', email: ADMIN_EMAIL, password: ADMIN_INITIAL_PASSWORD, role: 'owner' },
    });
  },
  // Last, because it wraps the access rules of everything above it.
  plugins: [
    payloadTotp({
      collection: 'users',
      forceSetup: true,
      forceWhiteBackgroundOnQrCode: true,
      totp: { issuer: 'Techorphic Admin' },
    }),
  ],
  typescript: { autoGenerate: false },
});
