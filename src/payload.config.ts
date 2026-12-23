import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { s3Storage } from '@payloadcms/storage-s3'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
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
  : sqliteAdapter({ client: { url: databaseUrl } })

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

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Team, Offers, Services, Industries, CaseStudies, Posts, Testimonials, Faqs, Leads, Subscribers, Pages, Media, Users],
  globals: [SiteSettings, Process],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db,
  sharp,
  plugins: [...storage],
})
