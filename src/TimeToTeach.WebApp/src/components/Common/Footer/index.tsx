import { Box, Container, Link, Stack } from '@mui/material';
import { blue } from '@mui/material/colors';

import { routes } from '../../../routes';

import { FooterHeadLine } from './FooterHeadLine';

export const Footer = () => {
  const footerGridAreas = {
    xs: `'logo legal contact'`,
  };

  const footerGridColumns = {
    xs: `2fr 1fr 1fr`,
  };

  return (
    <footer style={{ marginTop: 'auto' }}>
      <Box id="footer" sx={{ backgroundColor: blue[900] }}>
        <Container
          maxWidth="lg"
          sx={{
            display: 'grid',
            gap: 8,
            gridTemplateAreas: footerGridAreas,
            gridTemplateColumns: footerGridColumns,
          }}
          disableGutters
        >
          <Box component="img" gridArea="logo" loading="lazy" src="/Logo.png" />
          <Box gridArea="legal" sx={{ mt: 3 }}>
            <Stack spacing={{ xs: 3 }}>
              <FooterHeadLine text="Legal" />
              <Link href={routes.public.imprint}> Imprint </Link>
              <Link href={routes.public.privacy}> Privacy </Link>
            </Stack>
          </Box>
          <Box gridArea="contact" sx={{ mt: 3 }}>
            <Stack spacing={{ xs: 3 }}>
              <FooterHeadLine text="Contacts" />
              <Link href="#"> Contact1 </Link>
              <Link href="#"> Contact2 </Link>
            </Stack>
          </Box>
        </Container>
      </Box>
    </footer>
  );
};
