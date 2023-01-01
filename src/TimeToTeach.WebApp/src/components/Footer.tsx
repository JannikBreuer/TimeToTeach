import { Box, Container, Link, Palette } from "@mui/material";
import { blue } from '@mui/material/colors';

export function Footer() {

    const footerGridAreas = {
        xs: `'logo privacy imprint'`
    }

    const footerGridColumns = {
        xs: `3fr 1fr 1fr`
    }

    return (
        <footer>
            <Box id="footer" sx={{ backgroundColor: 'primary.500', padding: 5 }}>
                <Container sx={{ display: 'grid', gap: 8, gridTemplateAreas: footerGridAreas, gridTemplateColumns: footerGridColumns }} maxWidth="lg" disableGutters>
                    <Box gridArea="logo" component="img" loading="lazy" src="/Logo.png" />
                    <Box gridArea="imprint" >
                        <Link href="/Imprint"> Imprint </Link>
                    </Box>
                    <Box gridArea="privacy" >
                        <Link href="/privacy" > Privacy </Link>
                    </Box>
                </Container>
            </Box>
        </footer >
    )
}