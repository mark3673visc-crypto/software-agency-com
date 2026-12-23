import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Team } from './collections/Team'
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

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Team, Offers, Services, Industries, CaseStudies, Posts, Testimonials, Faqs, Leads, Subscribers, Media, Users],
  globals: [SiteSettings, Process],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
