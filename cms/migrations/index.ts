import * as migration_20261124_130959_initial from './20261124_130959_initial';
import * as migration_20261126_021411_biodynamic from './20261126_021411_biodynamic';
import * as migration_20261127_021328_elabel from './20261127_021328_elabel';
import * as migration_20261128_142047_admin_structure from './20261128_142047_admin_structure';
import * as migration_20261130_202035_e_labels from './20261130_202035_e_labels';
import * as migration_20261201_020254_posts_gallery from './20261201_020254_posts_gallery';
import * as migration_20261201_122650_people from './20261201_122650_people';
import * as migration_20261202_173758_site_photos_categories from './20261202_173758_site_photos_categories';
import * as migration_20261202_175458_people_show_name from './20261202_175458_people_show_name';
import * as migration_20261203_021931_social_links from './20261203_021931_social_links';
import * as migration_20261204_090000_separate_section_photos from './20261204_090000_separate_section_photos';
import * as migration_20261205_021829_admin_structure_consent from './20261205_021829_admin_structure_consent';
import * as migration_20261205_075541_wine_seo from './20261205_075541_wine_seo';
import * as migration_20261205_140000_not_found_section from './20261205_140000_not_found_section';
import * as migration_20261205_150000_certificates from './20261205_150000_certificates';
import * as migration_20261205_160000_timeline_items from './20261205_160000_timeline_items';
import * as migration_20261205_170000_wine_admin_groups from './20261205_170000_wine_admin_groups';
import * as migration_20261205_170100_wine_terms_data from './20261205_170100_wine_terms_data';
import * as migration_20261205_170200_admin_review from './20261205_170200_admin_review';
import * as migration_20261205_170300_people_names from './20261205_170300_people_names';
import * as migration_20261205_170400_checkbox_defaults from './20261205_170400_checkbox_defaults';
import * as migration_20261206_082618_wine_badge from './20261206_082618_wine_badge';
import * as migration_20261206_082700_wine_badge_data from './20261206_082700_wine_badge_data';
import * as migration_20261206_090431_section_terms from './20261206_090431_section_terms';
import * as migration_20261206_113242_media_alt_text from './20261206_113242_media_alt_text';
import * as migration_20261206_114412_wine_price from './20261206_114412_wine_price';
import * as migration_20261206_140000_legal_description from './20261206_140000_legal_description';
import * as migration_20261208_163103_consent_id from './20261208_163103_consent_id';
import * as migration_20261208_163200_remove_legal_page from './20261208_163200_remove_legal_page';
import * as migration_20261208_163300_land_vineyards from './20261208_163300_land_vineyards';
import * as migration_20261208_171102_wines_share from './20261208_171102_wines_share';
import * as migration_20261208_172214_share_images from './20261208_172214_share_images';
import * as migration_20261209_120000_unused_texts from './20261209_120000_unused_texts';
import * as migration_20261211_075215_seo_share from './20261211_075215_seo_share';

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
    name: '20261201_122650_people',
  },
  {
    up: migration_20261202_173758_site_photos_categories.up,
    down: migration_20261202_173758_site_photos_categories.down,
    name: '20261202_173758_site_photos_categories',
  },
  {
    up: migration_20261202_175458_people_show_name.up,
    down: migration_20261202_175458_people_show_name.down,
    name: '20261202_175458_people_show_name',
  },
  {
    up: migration_20261203_021931_social_links.up,
    down: migration_20261203_021931_social_links.down,
    name: '20261203_021931_social_links',
  },
  {
    up: migration_20261204_090000_separate_section_photos.up,
    down: migration_20261204_090000_separate_section_photos.down,
    name: '20261204_090000_separate_section_photos',
  },
  {
    up: migration_20261205_021829_admin_structure_consent.up,
    down: migration_20261205_021829_admin_structure_consent.down,
    name: '20261205_021829_admin_structure_consent',
  },
  {
    up: migration_20261205_075541_wine_seo.up,
    down: migration_20261205_075541_wine_seo.down,
    name: '20261205_075541_wine_seo',
  },
  {
    up: migration_20261205_140000_not_found_section.up,
    down: migration_20261205_140000_not_found_section.down,
    name: '20261205_140000_not_found_section',
  },
  {
    up: migration_20261205_150000_certificates.up,
    down: migration_20261205_150000_certificates.down,
    name: '20261205_150000_certificates',
  },
  {
    up: migration_20261205_160000_timeline_items.up,
    down: migration_20261205_160000_timeline_items.down,
    name: '20261205_160000_timeline_items',
  },
  {
    up: migration_20261205_170000_wine_admin_groups.up,
    down: migration_20261205_170000_wine_admin_groups.down,
    name: '20261205_170000_wine_admin_groups',
  },
  {
    up: migration_20261205_170100_wine_terms_data.up,
    down: migration_20261205_170100_wine_terms_data.down,
    name: '20261205_170100_wine_terms_data',
  },
  {
    up: migration_20261205_170200_admin_review.up,
    down: migration_20261205_170200_admin_review.down,
    name: '20261205_170200_admin_review',
  },
  {
    up: migration_20261205_170300_people_names.up,
    down: migration_20261205_170300_people_names.down,
    name: '20261205_170300_people_names',
  },
  {
    up: migration_20261205_170400_checkbox_defaults.up,
    down: migration_20261205_170400_checkbox_defaults.down,
    name: '20261205_170400_checkbox_defaults',
  },
  {
    up: migration_20261206_082618_wine_badge.up,
    down: migration_20261206_082618_wine_badge.down,
    name: '20261206_082618_wine_badge',
  },
  {
    up: migration_20261206_082700_wine_badge_data.up,
    down: migration_20261206_082700_wine_badge_data.down,
    name: '20261206_082700_wine_badge_data',
  },
  {
    up: migration_20261206_090431_section_terms.up,
    down: migration_20261206_090431_section_terms.down,
    name: '20261206_090431_section_terms',
  },
  {
    up: migration_20261206_113242_media_alt_text.up,
    down: migration_20261206_113242_media_alt_text.down,
    name: '20261206_113242_media_alt_text',
  },
  {
    up: migration_20261206_114412_wine_price.up,
    down: migration_20261206_114412_wine_price.down,
    name: '20261206_114412_wine_price',
  },
  {
    up: migration_20261206_140000_legal_description.up,
    down: migration_20261206_140000_legal_description.down,
    name: '20261206_140000_legal_description',
  },
  {
    up: migration_20261208_163103_consent_id.up,
    down: migration_20261208_163103_consent_id.down,
    name: '20261208_163103_consent_id',
  },
  {
    up: migration_20261208_163200_remove_legal_page.up,
    down: migration_20261208_163200_remove_legal_page.down,
    name: '20261208_163200_remove_legal_page',
  },
  {
    up: migration_20261208_163300_land_vineyards.up,
    down: migration_20261208_163300_land_vineyards.down,
    name: '20261208_163300_land_vineyards',
  },
  {
    up: migration_20261208_171102_wines_share.up,
    down: migration_20261208_171102_wines_share.down,
    name: '20261208_171102_wines_share',
  },
  {
    up: migration_20261208_172214_share_images.up,
    down: migration_20261208_172214_share_images.down,
    name: '20261208_172214_share_images',
  },
  {
    up: migration_20261209_120000_unused_texts.up,
    down: migration_20261209_120000_unused_texts.down,
    name: '20261209_120000_unused_texts',
  },
  {
    up: migration_20261211_075215_seo_share.up,
    down: migration_20261211_075215_seo_share.down,
    name: '20261211_075215_seo_share'
  },
];
