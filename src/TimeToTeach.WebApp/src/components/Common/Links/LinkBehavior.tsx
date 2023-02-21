import {
  Link as RouterLink,
  LinkProps as RouterLinkProps,
} from 'react-router-dom';
import { forwardRef } from 'react';

export const LinkBehavior = forwardRef<
  HTMLAnchorElement,
  Omit<RouterLinkProps, 'to'> & {
    href: string;
  }
>(({ href, ...other }, ref) => {
  // Map href (MUI) -> to (react-router)
  return (
    <RouterLink ref={ref} className="router-link-tests" to={href} {...other} />
  );
});
