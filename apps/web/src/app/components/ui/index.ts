/**
 * Angular wrappers for the Bootstrap 6 components (https://getbootstrap.com/docs/6.0/components/).
 *
 * Import individual pieces, or the whole kit:
 *   imports: [BS_UI]
 *
 * Live examples of every component: /ui-kit
 */
import { BsAccordion, BsAccordionItem } from './accordion/accordion';
import { BsAlert } from './alert/alert';
import { BsAvatar, BsAvatarStack } from './avatar/avatar';
import { BsBadge } from './badge/badge';
import { BsBreadcrumb } from './breadcrumb/breadcrumb';
import { BsButton } from './button/button';
import { BsButtonGroup, BsButtonToolbar } from './button-group/button-group';
import { BsCard, BsCardFooter, BsCardHeader } from './card/card';
import { BsCarousel, BsCarouselItem } from './carousel/carousel';
import { BsChip } from './chip/chip';
import { BsCloseButton } from './close-button/close-button';
import { BsCollapse, BsCollapseToggle } from './collapse/collapse';
import { BsDialog, BsDialogFooter } from './dialog/dialog';
import { BsDrawer, BsDrawerFooter } from './drawer/drawer';
import { BsListGroup, BsListGroupItem } from './list-group/list-group';
import { BsMenu, BsMenuDivider, BsMenuHeader, BsMenuItem, BsMenuToggle } from './menu/menu';
import { BsNav, BsNavItem, BsNavLink } from './nav/nav';
import { BsNavOverflow } from './nav-overflow/nav-overflow';
import { BsNavbar, BsNavbarBrand } from './navbar/navbar';
import { BsPagination } from './pagination/pagination';
import { BsPlaceholder } from './placeholder/placeholder';
import { BsPopover } from './popover/popover';
import { BsProgress } from './progress/progress';
import { BsScrollspy } from './scrollspy/scrollspy';
import { BsSpinner } from './spinner/spinner';
import { BsStepper } from './stepper/stepper';
import { BsTab, BsTabs } from './tabs/tabs';
import { BsToast, BsToastContainer, BsToaster } from './toast/toast';
import { BsToggler } from './toggler/toggler';
import { BsTooltip } from './tooltip/tooltip';

export * from './core/bootstrap';
export * from './accordion/accordion';
export * from './alert/alert';
export * from './avatar/avatar';
export * from './badge/badge';
export * from './breadcrumb/breadcrumb';
export * from './button/button';
export * from './button-group/button-group';
export * from './card/card';
export * from './carousel/carousel';
export * from './chip/chip';
export * from './close-button/close-button';
export * from './collapse/collapse';
export * from './dialog/dialog';
export * from './drawer/drawer';
export * from './list-group/list-group';
export * from './menu/menu';
export * from './nav/nav';
export * from './nav-overflow/nav-overflow';
export * from './navbar/navbar';
export * from './pagination/pagination';
export * from './placeholder/placeholder';
export * from './popover/popover';
export * from './progress/progress';
export * from './scrollspy/scrollspy';
export * from './spinner/spinner';
export * from './stepper/stepper';
export * from './tabs/tabs';
export * from './toast/toast';
export * from './toggler/toggler';
export * from './tooltip/tooltip';

/** Every Bootstrap UI component/directive, for `imports: [BS_UI]`. */
export const BS_UI = [
  BsAccordion,
  BsAccordionItem,
  BsAlert,
  BsAvatar,
  BsAvatarStack,
  BsBadge,
  BsBreadcrumb,
  BsButton,
  BsButtonGroup,
  BsButtonToolbar,
  BsCard,
  BsCardHeader,
  BsCardFooter,
  BsCarousel,
  BsCarouselItem,
  BsChip,
  BsCloseButton,
  BsCollapse,
  BsCollapseToggle,
  BsDialog,
  BsDialogFooter,
  BsDrawer,
  BsDrawerFooter,
  BsListGroup,
  BsListGroupItem,
  BsMenu,
  BsMenuToggle,
  BsMenuItem,
  BsMenuDivider,
  BsMenuHeader,
  BsNav,
  BsNavItem,
  BsNavLink,
  BsNavOverflow,
  BsNavbar,
  BsNavbarBrand,
  BsPagination,
  BsPlaceholder,
  BsPopover,
  BsProgress,
  BsScrollspy,
  BsSpinner,
  BsStepper,
  BsTab,
  BsTabs,
  BsToast,
  BsToastContainer,
  BsToaster,
  BsToggler,
  BsTooltip,
] as const;
