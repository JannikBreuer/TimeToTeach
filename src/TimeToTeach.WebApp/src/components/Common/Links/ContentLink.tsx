// Since the background color is white and the default color of the link is also white,
// there is an extra link component for the main content that has a more appropriate color.

import { Link, LinkProps } from '@mui/material';
import { FunctionComponent } from 'react';

export const ContentLink: FunctionComponent<LinkProps> = ({
  children,
  sx,
  ...linkProps
}) => {
  return (
    <Link sx={{ color: 'primary.main', ...sx }} {...linkProps}>
      {children}
    </Link>
  );
};
