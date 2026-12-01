import * as migration_20261124_130959_initial from './20261124_130959_initial';
import * as migration_20261126_021411_biodynamic from './20261126_021411_biodynamic';
import * as migration_20261127_021328_elabel from './20261127_021328_elabel';
import * as migration_20261128_142047_admin_structure from './20261128_142047_admin_structure';
import * as migration_20261130_202035_e_labels from './20261130_202035_e_labels';
import * as migration_20261201_020254_posts_gallery from './20261201_020254_posts_gallery';
import * as migration_20261201_122650_people from './20261201_122650_people';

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
    name: '20261128_142047_admin_structure',
  },
  {
    up: migration_20261130_202035_e_labels.up,
    down: migration_20261130_202035_e_labels.down,
    name: '20261130_202035_e_labels',
  },
  {
    up: migration_20261201_020254_posts_gallery.up,
    down: migration_20261201_020254_posts_gallery.down,
    name: '20261201_020254_posts_gallery',
  },
  {
    up: migration_20261201_122650_people.up,
    down: migration_20261201_122650_people.down,
    name: '20261201_122650_people'
  },
];
