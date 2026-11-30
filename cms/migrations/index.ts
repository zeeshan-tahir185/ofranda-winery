import * as migration_20261124_130959_initial from './20261124_130959_initial';
import * as migration_20261126_021411_biodynamic from './20261126_021411_biodynamic';
import * as migration_20261127_021328_elabel from './20261127_021328_elabel';
import * as migration_20261128_142047_admin_structure from './20261128_142047_admin_structure';

export const migrations = [
  {
    up: migration_20261124_130959_initial.up,
    down: migration_20261124_130959_initial.down,
    name: '20261124_130959_initial',
  },
  {
    up: migration_20261126_021411_biodynamic.up,
    down: migration_20261126_021411_biodynamic.down,
    name: '20261126_021411_biodynamic',
  },
  {
    up: migration_20261127_021328_elabel.up,
    down: migration_20261127_021328_elabel.down,
    name: '20261127_021328_elabel',
  },
  {
    up: migration_20261128_142047_admin_structure.up,
    down: migration_20261128_142047_admin_structure.down,
    name: '20261128_142047_admin_structure'
  },
];
