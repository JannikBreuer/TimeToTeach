import { createTheme, LinkProps } from '@mui/material';
import { blue, grey } from '@mui/material/colors';
import { FunctionComponent, PropsWithChildren, useMemo, useState } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';

import { LinkBehavior } from '../components/Common/Links/LinkBehavior';

export const ThemeProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const [mode, setMode] = useState<boolean>(false);

  const darkTheme = createTheme({
    palette: {
      mode: 'dark',
      background: {
        default: '#303030',
        paper: '#1E1E1E',
      },
      primary: {
        main: blue[500],
      },
      secondary: {
        main: '#64ffda',
      },
    },
    typography: {
      fontFamily: [
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(','),
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '@global': {
            '*::-webkit-scrollbar': {
              width: '50px',
            },
            '*::-webkit-scrollbar-thumb': {
              backgroundColor: 'rgba(0,0,0,.1)',
              outline: '1px solid slategrey',
            },
          },
          body: {
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: '#333333', // Dark grey color for the header
          },
        },
      },
      MuiToolbar: {
        styleOverrides: {
          root: {
            justifyContent: 'center', // Center align content in the toolbar
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: '#282828', // Slightly lighter grey color for the footer
          },
        },
      },
      MuiLink: {
        defaultProps: {
          component: LinkBehavior,
        } as LinkProps,
        styleOverrides: {
          root: {
            textDecoration: 'none',
            fontFamily: 'Arial',
            fontSize: '16px',
            '&:hover': {
              color: '#FFFFFF',
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          containedPrimary: {
            color: '#FFFFFF',
            backgroundColor: blue[500],
            '&:hover': {
              backgroundColor: blue[700],
            },
          },
          outlinedPrimary: {
            color: blue[500],
            borderColor: blue[500],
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
  });

  // export default customTheme;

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

  return <MuiThemeProvider theme={darkTheme}>{children}</MuiThemeProvider>;
};
