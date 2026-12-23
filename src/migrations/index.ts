import * as migration_20261223_045024_initial from './20261223_045024_initial';
import * as migration_20261223_045955_text_pages from './20261223_045955_text_pages';

export const migrations = [
  {
    up: migration_20261223_045024_initial.up,
    down: migration_20261223_045024_initial.down,
    name: '20261223_045024_initial',
  },
  {
    up: migration_20261223_045955_text_pages.up,
    down: migration_20261223_045955_text_pages.down,
    name: '20261223_045955_text_pages'
  },
];
