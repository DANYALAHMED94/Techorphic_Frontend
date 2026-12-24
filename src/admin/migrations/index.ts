import * as migration_20261224_221816_initial from './20261224_221816_initial';

export const migrations = [
  {
    up: migration_20261224_221816_initial.up,
    down: migration_20261224_221816_initial.down,
    name: '20261224_221816_initial',
  },
];
