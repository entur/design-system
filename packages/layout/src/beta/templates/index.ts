import { B2BApp } from './b2bapp';
import type {
  B2BAppComponent,
  B2BAppMainProps,
  B2BAppProps,
  B2BAppSectionProps,
  B2BAppSidebarComponent,
  B2BAppSidebarProps,
} from './b2bapp';
import { Portal } from './portal';
import type {
  PortalComponent,
  PortalMainProps,
  PortalProps,
  PortalStatusBarProps,
} from './portal';
import type {
  SidebarComponent,
  SidebarProps,
  SidebarSectionProps,
} from './Sidebar';

export type TemplateComponent = {
  B2BApp: B2BAppComponent;
  Portal: PortalComponent;
};

export const Template: TemplateComponent = {
  B2BApp,
  Portal,
};

export type {
  B2BAppComponent,
  B2BAppMainProps,
  B2BAppProps,
  B2BAppSectionProps,
  B2BAppSidebarComponent,
  B2BAppSidebarProps,
  PortalComponent,
  PortalMainProps,
  PortalProps,
  PortalStatusBarProps,
  SidebarComponent,
  SidebarProps,
  SidebarSectionProps,
};
