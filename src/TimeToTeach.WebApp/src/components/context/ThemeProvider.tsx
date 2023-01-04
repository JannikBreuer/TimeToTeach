import { createTheme, LinkProps } from '@mui/material';
import { blue } from '@mui/material/colors';
import { FunctionComponent, PropsWithChildren, useMemo } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';

import { LinkBehavior } from '../Links/LinkBehavior';

export const ThemeProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const customTheme = useMemo(
    () =>
      createTheme({
        palette: {},
        typography: {
          allVariants: {
            fontFamily: ['"Arial"', 'sans-serif'].join(','),
          },
        },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: {
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
              },
            },
          },
          MuiLink: {
            defaultProps: {
              component: LinkBehavior,
            } as LinkProps,
            styleOverrides: {
              root: {
                '&:hover': {
                  color: blue[500],
                },
                textDecoration: 'none',
                color: '#FFFFFF',
                fontFamily: 'Arial',
              },
            },
          },
          MuiButtonBase: {
            defaultProps: {
              LinkComponent: LinkBehavior,
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                '&:hover': {
                  color: blue[500],
                },
                color: '#FFFFFF',
              },
            },
          },
        },
      }),
    [],
  );

  return <MuiThemeProvider theme={customTheme}>{children}</MuiThemeProvider>;
};
