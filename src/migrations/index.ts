import * as migration_20261223_045024_initial from './20261223_045024_initial';
import * as migration_20261223_045955_text_pages from './20261223_045955_text_pages';
import * as migration_20261223_093821_roles_and_emails from './20261223_093821_roles_and_emails';

export const migrations = [
  {
    up: migration_20261223_045024_initial.up,
    down: migration_20261223_045024_initial.down,
    name: '20261223_045024_initial',
  },
  {
    up: migration_20261223_045955_text_pages.up,
    down: migration_20261223_045955_text_pages.down,
    name: '20261223_045955_text_pages',
  },
  {
    up: migration_20261223_093821_roles_and_emails.up,
    down: migration_20261223_093821_roles_and_emails.down,
    name: '20261223_093821_roles_and_emails'
  },
];
