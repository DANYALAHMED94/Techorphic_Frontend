import { Forbidden, type Access, type CollectionConfig, type FieldAccess } from 'payload';

// Who can do what in the admin panel:
//   owner    everything, including people and their roles
//   content  blog and pages, never leads
//   leads    leads and chats, never the website's content
// The sections for content and leads come later. Their access rules belong here too.
export type Role = 'owner' | 'content' | 'leads';

type WithUser = { req: { user: unknown } };

export const hasRole = ({ req }: WithUser, ...roles: Role[]) =>
  roles.includes((req.user as { role?: Role } | null)?.role as Role);

const ownerOnly: Access = (args) => hasRole(args, 'owner');
const ownerField: FieldAccess = (args) => hasRole(args, 'owner');
const ownerOrSelf: Access = ({ req }) =>
  hasRole({ req }, 'owner') || (req.user ? { id: { equals: req.user.id } } : false);

const MIN_PASSWORD = 12;

export const Users: CollectionConfig = {
  slug: 'users',
  // Supabase has a table of its own called "users".
  dbName: 'admin_users',
  labels: { singular: 'Person', plural: 'People' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    description: 'Everyone who can sign in to this panel, and what they can open.',
    hidden: ({ user }) => (user as unknown as { role?: Role })?.role !== 'owner',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
  },
  access: {
    create: ownerOnly,
    read: ownerOrSelf,
    update: ownerOrSelf,
    delete: ownerOnly,
    unlock: ownerOnly,
  },
  hooks: {
    beforeOperation: [
      // Payload lets the first visitor of an empty panel make themselves its first user. The owner
      // is created from the environment instead (see payload.config.ts), so that is refused.
      ({ operation, req }) => {
        if (operation === 'create' && !req.user && req.payloadAPI !== 'local') {
          throw new Forbidden(req.t);
        }
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'content',
      options: [
        { label: 'Owner: everything', value: 'owner' },
        { label: 'Content: blog and pages', value: 'content' },
        { label: 'Leads: enquiries and chats', value: 'leads' },
      ],
      access: { create: ownerField, update: ownerField },
    },
    {
      // Adds a rule to Payload's own password field. Virtual, so it gets no column: only the hash
      // is stored.
      name: 'password',
      type: 'text',
      virtual: true,
      admin: { hidden: true },
      validate: (value: unknown) =>
        value == null || String(value).length >= MIN_PASSWORD
          ? true
          : `Use at least ${MIN_PASSWORD} characters.`,
    },
  ],
};
