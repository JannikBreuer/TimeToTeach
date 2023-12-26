import { createTheme, LinkProps } from '@mui/material';
import { blue, grey } from '@mui/material/colors';
import { FunctionComponent, PropsWithChildren, useMemo } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';

import { LinkBehavior } from '../components/Common/Links/LinkBehavior';

export const ThemeProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const customTheme = useMemo(
    () =>
      createTheme({
        palette: {
          background: {
            default: grey[100],
          },
          primary: {
            main: blue[700],
          },
          secondary: {
            main: '#000000',
          },
        },
        typography: {
          inputLabel: {
            fontSize: '1rem',
            color: 'black',
          },
          allVariants: {
            fontFamily: [
              '"Open SansVariable"',
              '"Noto Sans ArabicVariable"',
              '"-apple-system"',
              '"system-ui"',
              'BlinkMacSystemFont',
              '"Segoe UI"',
              'Roboto',
              'Helvetica',
              'Arial',
              'FreeSans',
              '"sans-serif"',
              'Apple Color Emoji',
              '"Segoe UI Emoji"',
              '"Segoe UI Symbol"',
            ].join(','),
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
                  color: 'primary.main',
                },
                textDecoration: 'none',
                color: '#FFFFFF',
                fontFamily: 'Arial',
                fontSize: '16px',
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
              outlinedPrimary: {
                color: 'primary',
              },
              sizeSmall: {
                fontSize: 14,
                lineHeight: 1.14,
                letterSpacing: '0.4px',
              },
              sizeMedium: {
                fontSize: 16,
                lineHeight: 1.5,
                letterSpacing: '0.5px',
              },
              sizeLarge: {
                fontSize: 18,
                lineHeight: 1.33,
                letterSpacing: '0.7px',
              },
            },
          },
        },
      }),
    [],
  );

  return <MuiThemeProvider theme={customTheme}>{children}</MuiThemeProvider>;
};
