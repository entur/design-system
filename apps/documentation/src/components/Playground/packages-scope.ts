import * as a11y from '@entur/a11y';
import * as alert from '@entur/alert';
import * as button from '@entur/button';
import * as chip from '@entur/chip';
import * as datepicker from '@entur/datepicker';
import * as dropdown from '@entur/dropdown';
import * as expand from '@entur/expand';
import * as fileupload from '@entur/fileupload';
import * as form from '@entur/form';
import * as grid from '@entur/grid';
import * as icons from '@entur/icons';
import * as layout from '@entur/layout';
import * as layoutBeta from '@entur/layout/beta';
import * as loader from '@entur/loader';
import * as menu from '@entur/menu';
import * as menuBeta from '@entur/menu/beta';
import * as modal from '@entur/modal';
import * as tab from '@entur/tab';
import * as table from '@entur/table';
import * as tokens from '@entur/tokens';
import * as tooltip from '@entur/tooltip';
import * as travel from '@entur/travel';
import * as typography from '@entur/typography/legacy';
import * as typographyNew from '@entur/typography';
import * as utils from '@entur/utils';

export const packages = {
  ...a11y,
  ...alert,
  ...button,
  ...chip,
  ...datepicker,
  ...dropdown,
  ...expand,
  ...fileupload,
  ...form,
  ...grid,
  ...icons,
  ...layout,
  ...layoutBeta,
  ...loader,
  ...menu,
  // Aliased: @entur/menu/beta exports a SideNavigation that would otherwise
  // shadow the stable one used by the existing examples.
  SideNavigationBeta: menuBeta.SideNavigation,
  Footer: menuBeta.Footer,
  ...modal,
  ...tab,
  ...table,
  ...tokens,
  ...tooltip,
  ...travel,
  // New typography first so the legacy typography wins name clashes in the
  // existing examples; the clashing new components are reachable through
  // Beta-suffixed aliases.
  ...typographyNew,
  ...typography,
  LinkBeta: typographyNew.Link,
  UnorderedListBeta: typographyNew.UnorderedList,
  NumberedListBeta: typographyNew.NumberedList,
  ListItemBeta: typographyNew.ListItem,
  ...utils,
};

// What a snippet's own imports resolve to, so `import { Link } from
// '@entur/typography'` runs the new Link despite the clashes above.
export const modules: Record<string, Record<string, unknown>> = {
  '@entur/a11y': a11y,
  '@entur/alert': alert,
  '@entur/button': button,
  '@entur/chip': chip,
  '@entur/datepicker': datepicker,
  '@entur/dropdown': dropdown,
  '@entur/expand': expand,
  '@entur/fileupload': fileupload,
  '@entur/form': form,
  '@entur/grid': grid,
  '@entur/icons': icons,
  '@entur/layout': layout,
  '@entur/layout/beta': layoutBeta,
  '@entur/loader': loader,
  '@entur/menu': menu,
  '@entur/menu/beta': menuBeta,
  '@entur/modal': modal,
  '@entur/tab': tab,
  '@entur/table': table,
  '@entur/tokens': tokens,
  '@entur/tooltip': tooltip,
  '@entur/travel': travel,
  // Old snippets may still import legacy names from the main entry
  '@entur/typography': { ...typography, ...typographyNew },
  '@entur/typography/legacy': typography,
  '@entur/typography/beta': typographyNew,
  '@entur/utils': utils,
};
