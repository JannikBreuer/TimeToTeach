import { Box, Container, Grid } from "@mui/material";

export function Footer() {

    const footerGridAreas = {
        xs: `
            logo privacy imprint
        `
    }

    const footerGridColumns = {
        xs: `3fr repat(3, 1fr) 3fr`
    }

    return (
        <footer>
            <Box>
                <Container sx={{ display: 'grid', gap: 8 }} maxWidth="lg" disableGutters>
                    <Box gridArea="logo" component="img" loading="lazy" src="/Logo.png" />
                </Container>
            </Box>
        </footer>
    )
}