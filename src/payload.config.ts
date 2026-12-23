import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { resendAdapter } from '@payloadcms/email-resend'
import { s3Storage } from '@payloadcms/storage-s3'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig, type CollectionConfig, type GlobalConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Team } from './collections/Team'
import { Pages } from './collections/Pages'
import { Offers } from './collections/Offers'
import { Industries } from './collections/Industries'
import { CaseStudies } from './collections/CaseStudies'
import { Posts } from './collections/Posts'
import { Testimonials } from './collections/Testimonials'
import { Faqs } from './collections/Faqs'
import { Leads } from './collections/Leads'
import { Subscribers } from './collections/Subscribers'
import { SiteSettings } from './globals/SiteSettings'
import { Process } from './globals/Process'
import { revalidateAfterChange, revalidateAfterDelete, revalidateGlobal } from './hooks/revalidate'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Database: Supabase Postgres when DATABASE_URL is a postgres:// address (staging, production),
// otherwise a local SQLite file (e.g. file:./nexora.db) for working offline.
const databaseUrl = process.env.DATABASE_URL || ''
const usePostgres = /^postgres(ql)?:\/\//.test(databaseUrl)

const db = usePostgres
  ? postgresAdapter({
      pool: { connectionString: databaseUrl },
      // Schema changes reach Postgres only through migrations in src/migrations (npm run migrate:create).
      push: false,
      migrationDir: path.resolve(dirname, 'migrations'),
    })
  : sqliteAdapter({
      client: { url: databaseUrl },
      // In development Payload re-checks the tables whenever a page is first compiled, which briefly
      // locks the file. Wait for the lock instead of failing, and let reads carry on meanwhile (WAL).
      busyTimeout: 5000,
      wal: true,
    })

// File uploads: Supabase Storage (through its S3-compatible API) when S3_BUCKET is set,
// otherwise the local media/ folder. Netlify's disk is wiped on every deploy, so set these there.
const storage = process.env.S3_BUCKET
  ? [
      s3Storage({
        collections: { media: true },
        bucket: process.env.S3_BUCKET,
        config: {
          endpoint: process.env.S3_ENDPOINT,
          region: process.env.S3_REGION,
          forcePathStyle: true,
          credentials: {
            accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
            secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
          },
        },
      }),
    ]
  : []

// Email: Resend when RESEND_API_KEY is set. Without it, Payload prints each email to the server log,
// which is fine for working locally. EMAIL_FROM must be an address on a domain verified in Resend.
const email = process.env.RESEND_API_KEY
  ? resendAdapter({
      apiKey: process.env.RESEND_API_KEY,
      defaultFromAddress: process.env.EMAIL_FROM || 'onboarding@resend.dev',
      defaultFromName: process.env.EMAIL_FROM_NAME || 'NEXORA',
    })
  : undefined

// Everything visitors can see refreshes the site's cached pages when staff save it.
const PRIVATE = new Set(['leads', 'subscribers', 'users'])
const withRefresh = (c: CollectionConfig): CollectionConfig =>
  PRIVATE.has(c.slug)
    ? c
    : {
        ...c,
        hooks: {
          ...c.hooks,
          afterChange: [...(c.hooks?.afterChange || []), revalidateAfterChange],
          afterDelete: [...(c.hooks?.afterDelete || []), revalidateAfterDelete],
        },
      }
const withGlobalRefresh = (g: GlobalConfig): GlobalConfig => ({
  ...g,
  hooks: { ...g.hooks, afterChange: [...(g.hooks?.afterChange || []), revalidateGlobal] },
})

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Team, Offers, Services, Industries, CaseStudies, Posts, Testimonials, Faqs, Leads, Subscribers, Pages, Media, Users].map(withRefresh),
  globals: [SiteSettings, Process].map(withGlobalRefresh),
  email,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db,
  sharp,
  plugins: [...storage],
})
