import * as migration_20261223_045024_initial from './20261223_045024_initial';

export const migrations = [
  {
    up: migration_20261223_045024_initial.up,
    down: migration_20261223_045024_initial.down,
    name: '20261223_045024_initial'
  },
];
